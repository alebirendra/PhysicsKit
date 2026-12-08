import { useState } from 'react';
import {
  ArrowRight,
  BookOpen,
  Compass,
  FlaskConical,
  GraduationCap,
  Layers,
  MessageSquare,
  Search,
} from 'lucide-react';
import { CHAPTERS, SIMULATIONS, SUBJECTS, TOPICS } from '../../content/registry';
import { searchPhysicsContent } from '../../services/search/globalSearch';
import type { AppRoute, SearchResultItem, SimulationId } from '../../types/physics';

interface HomePageProps {
  recentSimIds: SimulationId[];
  completedTopicIds: string[];
  onNavigate: (
    route: AppRoute,
    params?: { subjectId?: string; chapterId?: string; topicId?: string; simId?: SimulationId; questionId?: string },
  ) => void;
}

export function HomePage({ recentSimIds, completedTopicIds, onNavigate }: HomePageProps) {
  const [heroQuery, setHeroQuery] = useState('');
  const heroResults = heroQuery.trim().length > 0 ? searchPhysicsContent(heroQuery, 8) : [];

  const vectorsChapter = CHAPTERS.find((c) => c.id === 'vectors');
  const kinematicsChapter = CHAPTERS.find((c) => c.id === 'kinematics');
  const kinematics2dChapter = CHAPTERS.find((c) => c.id === 'kinematics-2d');
  const circularChapter = CHAPTERS.find((c) => c.id === 'circular-motion');
  const dynamicsChapter = CHAPTERS.find((c) => c.id === 'dynamics');
  const commonForcesChapter = CHAPTERS.find((c) => c.id === 'common-forces');
  const workEnergyChapter = CHAPTERS.find((c) => c.id === 'work-energy');
  const momentumChapter = CHAPTERS.find((c) => c.id === 'momentum');
  const rotationalChapter = CHAPTERS.find((c) => c.id === 'rotational-motion');
  const torqueChapter = CHAPTERS.find((c) => c.id === 'torque-angular-momentum');
  const momentInertiaChapter = CHAPTERS.find((c) => c.id === 'moment-of-inertia');
  const rigidBodyChapter = CHAPTERS.find((c) => c.id === 'rigid-body-dynamics');
  const staticsChapter = CHAPTERS.find((c) => c.id === 'statics');
  const elasticityChapter = CHAPTERS.find((c) => c.id === 'elasticity');
  const gravitationChapter = CHAPTERS.find((c) => c.id === 'gravitation');
  const centralForceChapter = CHAPTERS.find((c) => c.id === 'central-force-motion');
  const orbitalChapter = CHAPTERS.find((c) => c.id === 'orbital-mechanics');
  const shmChapter = CHAPTERS.find((c) => c.id === 'oscillations');
  const dampedForcedChapter = CHAPTERS.find((c) => c.id === 'damped-forced-oscillations');
  const coupledChapter = CHAPTERS.find((c) => c.id === 'coupled-oscillations');
  const mechanicalWavesChapter = CHAPTERS.find((c) => c.id === 'mechanical-waves');
  const acceleratingFramesChapter = CHAPTERS.find((c) => c.id === 'accelerating-frames');
  const calculusVariationsChapter = CHAPTERS.find((c) => c.id === 'calculus-of-variations');
  const lagrangianMechanicsChapter = CHAPTERS.find((c) => c.id === 'lagrangian-mechanics');
  const symmetryConservationChapter = CHAPTERS.find((c) => c.id === 'symmetry-conservation');
  const hamiltonianChapter = CHAPTERS.find((c) => c.id === 'hamiltonian-mechanics');
  const perturbationChapter = CHAPTERS.find((c) => c.id === 'perturbation-theory');
  const nonlinearDynamicsChapter = CHAPTERS.find((c) => c.id === 'nonlinear-dynamics-chaos');
  const continuumMechanicsChapter = CHAPTERS.find((c) => c.id === 'continuum-mechanics');
  const specialRelativityChapter = CHAPTERS.find((c) => c.id === 'special-relativity');
  const statisticalMechanicsChapter = CHAPTERS.find((c) => c.id === 'statistical-mechanics');
  const numericalMethodsChapter = CHAPTERS.find((c) => c.id === 'numerical-methods');
  const molecularDynamicsChapter = CHAPTERS.find((c) => c.id === 'molecular-dynamics');
  const celestialMechanicsChapter = CHAPTERS.find((c) => c.id === 'celestial-mechanics');
  const advancedRigidBodyChapter = CHAPTERS.find((c) => c.id === 'advanced-rigid-body-dynamics');
  const contactImpactChapter = CHAPTERS.find((c) => c.id === 'contact-impact-mechanics');
  const oscillatingCoupledChapter = CHAPTERS.find((c) => c.id === 'oscillating-coupled-mechanics');
  const variationalGeometricChapter = CHAPTERS.find((c) => c.id === 'variational-geometric-mechanics');
  const emIntroChapter = CHAPTERS.find((c) => c.id === 'em-intro');
  const emMathToolsChapter = CHAPTERS.find((c) => c.id === 'em-math-tools');
  const emCoulombChapter = CHAPTERS.find((c) => c.id === 'em-coulomb');
  const emElectricFieldChapter = CHAPTERS.find((c) => c.id === 'em-electric-field');
  const featuredSims = SIMULATIONS.filter((s) =>
    ['em-ef-point-superposition', 'em-ef-continuous-distributions', 'em-ef-dipole-dynamics', 'em-ef-lines-flux'].includes(s.id),
  );
  const recentSims = recentSimIds
    .map((id) => SIMULATIONS.find((s) => s.id === id))
    .filter((s): s is NonNullable<typeof s> => Boolean(s));

  const vectorsDone = vectorsChapter
    ? vectorsChapter.topicIds.filter((id) => completedTopicIds.includes(id)).length
    : 0;
  const progressPct = vectorsChapter
    ? Math.round((vectorsDone / Math.max(1, vectorsChapter.topicIds.length)) * 100)
    : 0;
  const kinematicsDone = kinematicsChapter
    ? kinematicsChapter.topicIds.filter((id) => completedTopicIds.includes(id)).length
    : 0;
  const kinProgressPct = kinematicsChapter
    ? Math.round((kinematicsDone / Math.max(1, kinematicsChapter.topicIds.length)) * 100)
    : 0;
  const kinematics2dDone = kinematics2dChapter
    ? kinematics2dChapter.topicIds.filter((id) => completedTopicIds.includes(id)).length
    : 0;
  const kin2dProgressPct = kinematics2dChapter
    ? Math.round((kinematics2dDone / Math.max(1, kinematics2dChapter.topicIds.length)) * 100)
    : 0;
  const circularDone = circularChapter
    ? circularChapter.topicIds.filter((id) => completedTopicIds.includes(id)).length
    : 0;
  const circProgressPct = circularChapter
    ? Math.round((circularDone / Math.max(1, circularChapter.topicIds.length)) * 100)
    : 0;
  const dynamicsDone = dynamicsChapter
    ? dynamicsChapter.topicIds.filter((id) => completedTopicIds.includes(id)).length
    : 0;
  const dynProgressPct = dynamicsChapter
    ? Math.round((dynamicsDone / Math.max(1, dynamicsChapter.topicIds.length)) * 100)
    : 0;
  const commonForcesDone = commonForcesChapter
    ? commonForcesChapter.topicIds.filter((id) => completedTopicIds.includes(id)).length
    : 0;
  const cfProgressPct = commonForcesChapter
    ? Math.round((commonForcesDone / Math.max(1, commonForcesChapter.topicIds.length)) * 100)
    : 0;
  const workEnergyDone = workEnergyChapter
    ? workEnergyChapter.topicIds.filter((id) => completedTopicIds.includes(id)).length
    : 0;
  const weProgressPct = workEnergyChapter
    ? Math.round((workEnergyDone / Math.max(1, workEnergyChapter.topicIds.length)) * 100)
    : 0;
  const momentumDone = momentumChapter
    ? momentumChapter.topicIds.filter((id) => completedTopicIds.includes(id)).length
    : 0;
  const momProgressPct = momentumChapter
    ? Math.round((momentumDone / Math.max(1, momentumChapter.topicIds.length)) * 100)
    : 0;
  const rotationalDone = rotationalChapter
    ? rotationalChapter.topicIds.filter((id) => completedTopicIds.includes(id)).length
    : 0;
  const rotProgressPct = rotationalChapter
    ? Math.round((rotationalDone / Math.max(1, rotationalChapter.topicIds.length)) * 100)
    : 0;
  const torqueDone = torqueChapter
    ? torqueChapter.topicIds.filter((id) => completedTopicIds.includes(id)).length
    : 0;
  const torqueProgressPct = torqueChapter
    ? Math.round((torqueDone / Math.max(1, torqueChapter.topicIds.length)) * 100)
    : 0;
  const momentInertiaDone = momentInertiaChapter
    ? momentInertiaChapter.topicIds.filter((id) => completedTopicIds.includes(id)).length
    : 0;
  const moiProgressPct = momentInertiaChapter
    ? Math.round((momentInertiaDone / Math.max(1, momentInertiaChapter.topicIds.length)) * 100)
    : 0;
  const rigidBodyDone = rigidBodyChapter
    ? rigidBodyChapter.topicIds.filter((id) => completedTopicIds.includes(id)).length
    : 0;
  const rbProgressPct = rigidBodyChapter
    ? Math.round((rigidBodyDone / Math.max(1, rigidBodyChapter.topicIds.length)) * 100)
    : 0;
  const staticsDone = staticsChapter
    ? staticsChapter.topicIds.filter((id) => completedTopicIds.includes(id)).length
    : 0;
  const statProgressPct = staticsChapter
    ? Math.round((staticsDone / Math.max(1, staticsChapter.topicIds.length)) * 100)
    : 0;
  const elasticityDone = elasticityChapter
    ? elasticityChapter.topicIds.filter((id) => completedTopicIds.includes(id)).length
    : 0;
  const elastProgressPct = elasticityChapter
    ? Math.round((elasticityDone / Math.max(1, elasticityChapter.topicIds.length)) * 100)
    : 0;
  const gravitationDone = gravitationChapter
    ? gravitationChapter.topicIds.filter((id) => completedTopicIds.includes(id)).length
    : 0;
  const gravProgressPct = gravitationChapter
    ? Math.round((gravitationDone / Math.max(1, gravitationChapter.topicIds.length)) * 100)
    : 0;
  const centralForceDone = centralForceChapter
    ? centralForceChapter.topicIds.filter((id) => completedTopicIds.includes(id)).length
    : 0;
  const cfMotionProgressPct = centralForceChapter
    ? Math.round((centralForceDone / Math.max(1, centralForceChapter.topicIds.length)) * 100)
    : 0;
  const orbitalDone = orbitalChapter
    ? orbitalChapter.topicIds.filter((id) => completedTopicIds.includes(id)).length
    : 0;
  const orbitalProgressPct = orbitalChapter
    ? Math.round((orbitalDone / Math.max(1, orbitalChapter.topicIds.length)) * 100)
    : 0;
  const shmDone = shmChapter
    ? shmChapter.topicIds.filter((id) => completedTopicIds.includes(id)).length
    : 0;
  const shmProgressPct = shmChapter
    ? Math.round((shmDone / Math.max(1, shmChapter.topicIds.length)) * 100)
    : 0;
  const dampedForcedDone = dampedForcedChapter
    ? dampedForcedChapter.topicIds.filter((id) => completedTopicIds.includes(id)).length
    : 0;
  const dfProgressPct = dampedForcedChapter
    ? Math.round((dampedForcedDone / Math.max(1, dampedForcedChapter.topicIds.length)) * 100)
    : 0;
  const coupledDone = coupledChapter
    ? coupledChapter.topicIds.filter((id) => completedTopicIds.includes(id)).length
    : 0;
  const coProgressPct = coupledChapter
    ? Math.round((coupledDone / Math.max(1, coupledChapter.topicIds.length)) * 100)
    : 0;
  const mechanicalWavesDone = mechanicalWavesChapter
    ? mechanicalWavesChapter.topicIds.filter((id) => completedTopicIds.includes(id)).length
    : 0;
  const mwProgressPct = mechanicalWavesChapter
    ? Math.round((mechanicalWavesDone / Math.max(1, mechanicalWavesChapter.topicIds.length)) * 100)
    : 0;
  const acceleratingFramesDone = acceleratingFramesChapter
    ? acceleratingFramesChapter.topicIds.filter((id) => completedTopicIds.includes(id)).length
    : 0;
  const afProgressPct = acceleratingFramesChapter
    ? Math.round((acceleratingFramesDone / Math.max(1, acceleratingFramesChapter.topicIds.length)) * 100)
    : 0;
  const calculusVariationsDone = calculusVariationsChapter
    ? calculusVariationsChapter.topicIds.filter((id) => completedTopicIds.includes(id)).length
    : 0;
  const cvProgressPct = calculusVariationsChapter
    ? Math.round((calculusVariationsDone / Math.max(1, calculusVariationsChapter.topicIds.length)) * 100)
    : 0;
  const lagrangianMechanicsDone = lagrangianMechanicsChapter
    ? lagrangianMechanicsChapter.topicIds.filter((id) => completedTopicIds.includes(id)).length
    : 0;
  const lmProgressPct = lagrangianMechanicsChapter
    ? Math.round((lagrangianMechanicsDone / Math.max(1, lagrangianMechanicsChapter.topicIds.length)) * 100)
    : 0;
  const symmetryConservationDone = symmetryConservationChapter
    ? symmetryConservationChapter.topicIds.filter((id) => completedTopicIds.includes(id)).length
    : 0;
  const scProgressPct = symmetryConservationChapter
    ? Math.round((symmetryConservationDone / Math.max(1, symmetryConservationChapter.topicIds.length)) * 100)
    : 0;
  const hamiltonianDone = hamiltonianChapter
    ? hamiltonianChapter.topicIds.filter((id) => completedTopicIds.includes(id)).length
    : 0;
  const hmProgressPct = hamiltonianChapter
    ? Math.round((hamiltonianDone / Math.max(1, hamiltonianChapter.topicIds.length)) * 100)
    : 0;
  const perturbationDone = perturbationChapter
    ? perturbationChapter.topicIds.filter((id) => completedTopicIds.includes(id)).length
    : 0;
  const ptProgressPct = perturbationChapter
    ? Math.round((perturbationDone / Math.max(1, perturbationChapter.topicIds.length)) * 100)
    : 0;
  const nonlinearDynamicsDone = nonlinearDynamicsChapter
    ? nonlinearDynamicsChapter.topicIds.filter((id) => completedTopicIds.includes(id)).length
    : 0;
  const ndProgressPct = nonlinearDynamicsChapter
    ? Math.round((nonlinearDynamicsDone / Math.max(1, nonlinearDynamicsChapter.topicIds.length)) * 100)
    : 0;
  const continuumMechanicsDone = continuumMechanicsChapter
    ? continuumMechanicsChapter.topicIds.filter((id) => completedTopicIds.includes(id)).length
    : 0;
  const cmProgressPct = continuumMechanicsChapter
    ? Math.round((continuumMechanicsDone / Math.max(1, continuumMechanicsChapter.topicIds.length)) * 100)
    : 0;
  const specialRelativityDone = specialRelativityChapter
    ? specialRelativityChapter.topicIds.filter((id) => completedTopicIds.includes(id)).length
    : 0;
  const srProgressPct = specialRelativityChapter
    ? Math.round((specialRelativityDone / Math.max(1, specialRelativityChapter.topicIds.length)) * 100)
    : 0;
  const statisticalMechanicsDone = statisticalMechanicsChapter
    ? statisticalMechanicsChapter.topicIds.filter((id) => completedTopicIds.includes(id)).length
    : 0;
  const smProgressPct = statisticalMechanicsChapter
    ? Math.round((statisticalMechanicsDone / Math.max(1, statisticalMechanicsChapter.topicIds.length)) * 100)
    : 0;
  const numericalMethodsDone = numericalMethodsChapter
    ? numericalMethodsChapter.topicIds.filter((id) => completedTopicIds.includes(id)).length
    : 0;
  const nmProgressPct = numericalMethodsChapter
    ? Math.round((numericalMethodsDone / Math.max(1, numericalMethodsChapter.topicIds.length)) * 100)
    : 0;
  const molecularDynamicsDone = molecularDynamicsChapter
    ? molecularDynamicsChapter.topicIds.filter((id) => completedTopicIds.includes(id)).length
    : 0;
  const mdProgressPct = molecularDynamicsChapter
    ? Math.round((molecularDynamicsDone / Math.max(1, molecularDynamicsChapter.topicIds.length)) * 100)
    : 0;
  const celestialMechanicsDone = celestialMechanicsChapter
    ? celestialMechanicsChapter.topicIds.filter((id) => completedTopicIds.includes(id)).length
    : 0;
  const celProgressPct = celestialMechanicsChapter
    ? Math.round((celestialMechanicsDone / Math.max(1, celestialMechanicsChapter.topicIds.length)) * 100)
    : 0;
  const advancedRigidBodyDone = advancedRigidBodyChapter
    ? advancedRigidBodyChapter.topicIds.filter((id) => completedTopicIds.includes(id)).length
    : 0;
  const argProgressPct = advancedRigidBodyChapter
    ? Math.round((advancedRigidBodyDone / Math.max(1, advancedRigidBodyChapter.topicIds.length)) * 100)
    : 0;
  const contactImpactDone = contactImpactChapter
    ? contactImpactChapter.topicIds.filter((id) => completedTopicIds.includes(id)).length
    : 0;
  const cimProgressPct = contactImpactChapter
    ? Math.round((contactImpactDone / Math.max(1, contactImpactChapter.topicIds.length)) * 100)
    : 0;
  const oscillatingCoupledDone = oscillatingCoupledChapter
    ? oscillatingCoupledChapter.topicIds.filter((id) => completedTopicIds.includes(id)).length
    : 0;
  const ocmProgressPct = oscillatingCoupledChapter
    ? Math.round((oscillatingCoupledDone / Math.max(1, oscillatingCoupledChapter.topicIds.length)) * 100)
    : 0;
  const variationalGeometricDone = variationalGeometricChapter
    ? variationalGeometricChapter.topicIds.filter((id) => completedTopicIds.includes(id)).length
    : 0;
  const vgmProgressPct = variationalGeometricChapter
    ? Math.round((variationalGeometricDone / Math.max(1, variationalGeometricChapter.topicIds.length)) * 100)
    : 0;
  const emIntroDone = emIntroChapter
    ? emIntroChapter.topicIds.filter((id) => completedTopicIds.includes(id)).length
    : 0;
  const emIntroProgressPct = emIntroChapter
    ? Math.round((emIntroDone / Math.max(1, emIntroChapter.topicIds.length)) * 100)
    : 0;
  const emMathToolsDone = emMathToolsChapter
    ? emMathToolsChapter.topicIds.filter((id) => completedTopicIds.includes(id)).length
    : 0;
  const emMathToolsProgressPct = emMathToolsChapter
    ? Math.round((emMathToolsDone / Math.max(1, emMathToolsChapter.topicIds.length)) * 100)
    : 0;
  const emCoulombDone = emCoulombChapter
    ? emCoulombChapter.topicIds.filter((id) => completedTopicIds.includes(id)).length
    : 0;
  const emCoulombProgressPct = emCoulombChapter
    ? Math.round((emCoulombDone / Math.max(1, emCoulombChapter.topicIds.length)) * 100)
    : 0;
  const emElectricFieldDone = emElectricFieldChapter
    ? emElectricFieldChapter.topicIds.filter((id) => completedTopicIds.includes(id)).length
    : 0;
  const emElectricFieldProgressPct = emElectricFieldChapter
    ? Math.round((emElectricFieldDone / Math.max(1, emElectricFieldChapter.topicIds.length)) * 100)
    : 0;

  const handleSelectSearch = (item: SearchResultItem) => {
    setHeroQuery('');
    onNavigate(item.route, item.params);
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 space-y-12">
      {/* HERO SECTION */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-7 flex flex-col justify-start lg:sticky lg:top-20 lg:self-start space-y-5">
          <div className="text-sm font-semibold text-blue-600">
            Understand Physics. See It. Explore It.
          </div>
          <h1 className="text-3xl sm:text-4xl lg:text-[2.65rem] font-bold tracking-tight text-slate-900 leading-[1.14] text-balance">
            Learn physics by manipulating live geometry and equations.
          </h1>
          <p className="text-base text-slate-600 leading-relaxed max-w-2xl">
            PhysicsKit pairs clear conceptual lessons with real-time 1D, 2D, and 3D simulations, step-by-step derivations, interactive quizzes, and an AI physics tutor across Classical Mechanics (Vectors through Further Variational &amp; Geometric Mechanics) and Electricity and Magnetism (Chapters 1–4: Intro, Mathematical Tools, Coulomb&apos;s Law, &amp; Electric Field).
          </p>

          {/* Hero Search Bar */}
          <div className="relative max-w-xl pt-1">
            <label htmlFor="home-explore-search" className="sr-only">
              What would you like to explore?
            </label>
            <Search
              className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <input
              id="home-explore-search"
              type="search"
              value={heroQuery}
              onChange={(e) => setHeroQuery(e.target.value)}
              placeholder="What would you like to explore?"
              className="w-full h-12 pl-10 pr-4 rounded-xl border border-slate-300 bg-white text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-600 focus:outline-none shadow-sm"
            />

            {heroQuery.trim().length > 0 && (
              <div className="absolute left-0 right-0 top-14 bg-white border border-slate-200 rounded-xl shadow-lg z-20 max-h-80 overflow-y-auto divide-y divide-slate-100">
                {heroResults.length === 0 ? (
                  <div className="p-4 text-sm text-slate-500">
                    No matches for “{heroQuery}”. Try “vectors”, “definite integral”, or “instantaneous velocity”.
                  </div>
                ) : (
                  heroResults.map((res) => (
                    <button
                      key={res.id}
                      type="button"
                      onClick={() => handleSelectSearch(res)}
                      className="w-full text-left px-4 py-3 hover:bg-slate-50 flex items-center justify-between gap-3"
                    >
                      <div className="min-w-0">
                        <div className="text-sm font-semibold text-slate-900 truncate">{res.title}</div>
                        <div className="text-xs text-slate-500 truncate">{res.subtitle}</div>
                      </div>
                      <span className="text-xs font-medium text-blue-600 shrink-0">{res.category}</span>
                    </button>
                  ))
                )}
              </div>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-3 pt-1">
            <button
              type="button"
              onClick={() => onNavigate('chapter', { chapterId: 'vectors' })}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold transition-colors whitespace-nowrap"
            >
              <span>Explore Chapter 1: Vectors</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => onNavigate('chapter', { chapterId: 'variational-geometric-mechanics' })}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg border border-blue-200 bg-blue-50/70 hover:bg-blue-50 text-blue-900 text-sm font-semibold transition-colors whitespace-nowrap"
            >
              <span>Ch. 38: Variational &amp; Geometric Mechanics</span>
              <ArrowRight className="w-4 h-4 text-blue-600" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => onNavigate('chapter', { chapterId: 'em-intro' })}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg border border-sky-200 bg-sky-50/70 hover:bg-sky-50 text-sky-900 text-sm font-semibold transition-colors whitespace-nowrap"
            >
              <span>E&amp;M Ch. 1: Intro to Electricity &amp; Magnetism</span>
              <ArrowRight className="w-4 h-4 text-sky-600" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => onNavigate('chapter', { chapterId: 'em-math-tools' })}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg border border-blue-200 bg-blue-50/70 hover:bg-blue-50 text-blue-900 text-sm font-semibold transition-colors whitespace-nowrap"
            >
              <span>E&amp;M Ch. 2: Mathematical Tools</span>
              <ArrowRight className="w-4 h-4 text-blue-600" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => onNavigate('chapter', { chapterId: 'em-coulomb' })}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg border border-sky-200 bg-sky-50/70 hover:bg-sky-50 text-sky-900 text-sm font-semibold transition-colors whitespace-nowrap"
            >
              <span>E&amp;M Ch. 3: Charge &amp; Coulomb&apos;s Law</span>
              <ArrowRight className="w-4 h-4 text-sky-600" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => onNavigate('chapter', { chapterId: 'em-electric-field' })}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg border border-sky-300 bg-sky-50 hover:bg-sky-100 text-sky-950 text-sm font-semibold transition-colors whitespace-nowrap"
            >
              <span>E&amp;M Ch. 4: Electric Field</span>
              <ArrowRight className="w-4 h-4 text-sky-700" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Active Chapters Card Grid (Classical Mechanics -> Ch. 1 to Ch. 14) */}
        <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-2">
          {[
            { ch: vectorsChapter, pct: progressPct, unit: 'topics', featured: false },
            { ch: kinematicsChapter, pct: kinProgressPct, unit: 'sections', featured: false },
            { ch: kinematics2dChapter, pct: kin2dProgressPct, unit: 'sections', featured: false },
            { ch: circularChapter, pct: circProgressPct, unit: 'sections', featured: false },
            { ch: dynamicsChapter, pct: dynProgressPct, unit: 'sections', featured: false },
            { ch: commonForcesChapter, pct: cfProgressPct, unit: 'sections', featured: false },
            { ch: workEnergyChapter, pct: weProgressPct, unit: 'sections', featured: false },
            { ch: momentumChapter, pct: momProgressPct, unit: 'sections', featured: false },
            { ch: rotationalChapter, pct: rotProgressPct, unit: 'sections', featured: false },
            { ch: torqueChapter, pct: torqueProgressPct, unit: 'sections', featured: false },
            { ch: momentInertiaChapter, pct: moiProgressPct, unit: 'sections', featured: false },
            { ch: rigidBodyChapter, pct: rbProgressPct, unit: 'sections', featured: false },
            { ch: staticsChapter, pct: statProgressPct, unit: 'sections', featured: false },
            { ch: elasticityChapter, pct: elastProgressPct, unit: 'sections', featured: false },
            { ch: gravitationChapter, pct: gravProgressPct, unit: 'sections', featured: false },
            { ch: centralForceChapter, pct: cfMotionProgressPct, unit: 'sections', featured: false },
            { ch: orbitalChapter, pct: orbitalProgressPct, unit: 'sections', featured: false },
            { ch: shmChapter, pct: shmProgressPct, unit: 'sections', featured: false },
            { ch: dampedForcedChapter, pct: dfProgressPct, unit: 'sections', featured: false },
            { ch: coupledChapter, pct: coProgressPct, unit: 'sections', featured: false },
            { ch: mechanicalWavesChapter, pct: mwProgressPct, unit: 'sections', featured: false },
            { ch: acceleratingFramesChapter, pct: afProgressPct, unit: 'sections', featured: false },
            { ch: calculusVariationsChapter, pct: cvProgressPct, unit: 'sections', featured: false },
            { ch: lagrangianMechanicsChapter, pct: lmProgressPct, unit: 'sections', featured: false },
            { ch: symmetryConservationChapter, pct: scProgressPct, unit: 'sections', featured: false },
            { ch: hamiltonianChapter, pct: hmProgressPct, unit: 'sections', featured: false },
            { ch: perturbationChapter, pct: ptProgressPct, unit: 'sections', featured: false },
            { ch: nonlinearDynamicsChapter, pct: ndProgressPct, unit: 'sections', featured: false },
            { ch: continuumMechanicsChapter, pct: cmProgressPct, unit: 'sections', featured: false },
            { ch: specialRelativityChapter, pct: srProgressPct, unit: 'sections', featured: false },
            { ch: statisticalMechanicsChapter, pct: smProgressPct, unit: 'sections', featured: false },
            { ch: numericalMethodsChapter, pct: nmProgressPct, unit: 'sections', featured: false },
            { ch: molecularDynamicsChapter, pct: mdProgressPct, unit: 'sections', featured: false },
            { ch: celestialMechanicsChapter, pct: celProgressPct, unit: 'sections', featured: false },
            { ch: advancedRigidBodyChapter, pct: argProgressPct, unit: 'sections', featured: false },
            { ch: contactImpactChapter, pct: cimProgressPct, unit: 'sections', featured: false },
            { ch: oscillatingCoupledChapter, pct: ocmProgressPct, unit: 'sections', featured: false },
            { ch: variationalGeometricChapter, pct: vgmProgressPct, unit: 'sections', featured: false },
            { ch: emIntroChapter, pct: emIntroProgressPct, unit: 'sections', featured: false },
            { ch: emMathToolsChapter, pct: emMathToolsProgressPct, unit: 'sections', featured: false },
            { ch: emCoulombChapter, pct: emCoulombProgressPct, unit: 'sections', featured: false },
            { ch: emElectricFieldChapter, pct: emElectricFieldProgressPct, unit: 'sections', featured: true },
          ].map(
            ({ ch, pct, unit, featured }) =>
              ch && (
                <div
                  key={ch.id}
                  className={`bg-white rounded-2xl p-3.5 flex flex-col justify-between shadow-sm space-y-2 border ${
                    featured ? 'border-blue-200' : 'border-slate-200'
                  }`}
                >
                  <div className="flex items-center justify-between text-[11px] text-slate-500">
                    <span className={featured ? 'text-blue-700 font-semibold' : ''}>
                      {SUBJECTS.find((s) => s.id === ch.subjectId)?.title ?? 'Physics'} · Chapter {ch.number}
                    </span>
                    <span className="font-mono tabular-nums">{pct}% complete</span>
                  </div>
                  <div className="flex items-center justify-between gap-3">
                    <div className="min-w-0">
                      <h2 className="text-[15px] font-bold text-slate-900 leading-snug">{ch.title}</h2>
                      <div className="text-[11px] font-mono text-slate-500 mt-0.5">
                        {ch.topicIds.length} {unit} · {ch.simulationIds.length} labs · {ch.estimatedMinutes}m
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => onNavigate('chapter', { chapterId: ch.id })}
                      className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-white text-xs font-semibold transition-colors shrink-0 ${
                        featured ? 'bg-blue-600 hover:bg-blue-700' : 'bg-slate-900 hover:bg-slate-800'
                      }`}
                    >
                      <span>{ch.number === 1 && ch.subjectId === 'classical-mechanics' ? 'Explore Chapter' : `Explore Ch. ${ch.number}`}</span>
                      <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              ),
          )}
        </div>
      </section>

      {/* FEATURED PHYSICS SIMULATIONS */}
      <section className="space-y-4">
        <div className="flex items-end justify-between gap-4">
          <div>
            <h2 className="text-xl font-bold text-slate-900">Featured Physics Simulations</h2>
            <p className="text-sm text-slate-600 mt-0.5">
              Real-time mathematical visualizations driven by live parameter controls.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('simulations')}
            className="text-sm font-medium text-blue-600 hover:text-blue-700 whitespace-nowrap"
          >
            View all {SIMULATIONS.length} simulations
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {featuredSims.map((sim) => (
            <button
              key={sim.id}
              type="button"
              onClick={() => onNavigate('simulations', { simId: sim.id })}
              className="text-left bg-white border border-slate-200 hover:border-blue-300 rounded-xl p-4 transition-colors flex flex-col justify-between gap-4"
            >
              <div>
                <div className="flex items-center justify-between text-xs text-slate-500">
                  <span>
                    {sim.chapterId === 'em-electric-field'
                      ? 'E&M Electric Field Lab'
                      : sim.chapterId === 'em-coulomb'
                      ? 'E&M Coulomb Lab'
                      : sim.chapterId === 'em-math-tools'
                      ? 'E&M Math Tools Lab'
                      : sim.chapterId === 'em-intro'
                      ? 'Intro to E&M Lab'
                      : sim.chapterId === 'variational-geometric-mechanics'
                      ? 'Variational & Geometric Lab'
                      : sim.chapterId === 'oscillating-coupled-mechanics'
                      ? 'Oscillating & Coupled Lab'
                      : sim.chapterId === 'contact-impact-mechanics'
                      ? 'Contact & Impact Lab'
                      : sim.chapterId === 'advanced-rigid-body-dynamics'
                      ? 'Advanced Rigid-Body Lab'
                      : sim.chapterId === 'celestial-mechanics'
                      ? 'Celestial Mechanics Lab'
                      : sim.chapterId === 'molecular-dynamics'
                      ? 'Classical Molecular Dynamics Lab'
                      : sim.chapterId === 'numerical-methods'
                      ? 'Numerical Methods Lab'
                      : sim.chapterId === 'statistical-mechanics'
                      ? 'Statistical Mechanics Lab'
                      : sim.chapterId === 'special-relativity'
                      ? 'Special Relativity Lab'
                      : sim.chapterId === 'continuum-mechanics'
                      ? 'Continuum Mechanics Lab'
                      : sim.chapterId === 'nonlinear-dynamics-chaos'
                      ? 'Nonlinear Dynamics & Chaos Lab'
                      : sim.chapterId === 'perturbation-theory'
                      ? 'Perturbation Theory Lab'
                      : sim.chapterId === 'hamiltonian-mechanics'
                      ? 'Hamiltonian Mechanics Lab'
                      : sim.chapterId === 'symmetry-conservation'
                      ? 'Symmetry & Conservation Lab'
                      : sim.chapterId === 'lagrangian-mechanics'
                      ? 'Lagrangian Mechanics Lab'
                      : sim.chapterId === 'calculus-of-variations'
                      ? 'Calculus of Variations Lab'
                      : sim.chapterId === 'accelerating-frames'
                      ? 'Accelerating Frames Lab'
                      : sim.chapterId === 'mechanical-waves'
                      ? 'Mechanical Waves Lab'
                      : sim.chapterId === 'coupled-oscillations'
                      ? 'Coupled Oscillations Lab'
                      : sim.chapterId === 'damped-forced-oscillations'
                      ? 'Damped & Forced Oscillations Lab'
                      : sim.chapterId === 'oscillations'
                      ? 'Simple Harmonic Motion Lab'
                      : sim.chapterId === 'orbital-mechanics'
                      ? 'Orbital Mechanics Lab'
                      : sim.chapterId === 'central-force-motion'
                      ? 'Central-Force Lab'
                      : sim.chapterId === 'gravitation'
                      ? 'Gravitation Lab'
                      : sim.chapterId === 'elasticity'
                      ? 'Elasticity Lab'
                      : sim.chapterId === 'statics'
                      ? 'Statics Lab'
                      : sim.chapterId === 'rigid-body-dynamics'
                      ? 'Rigid-Body Lab'
                      : sim.chapterId === 'moment-of-inertia'
                        ? 'Moment of Inertia Lab'
                      : sim.chapterId === 'torque-angular-momentum'
                        ? 'Torque & Angular Momentum Lab'
                      : sim.chapterId === 'rotational-motion'
                        ? 'Rotational Kinematics Lab'
                      : sim.chapterId === 'momentum'
                        ? 'Momentum & Collisions Lab'
                        : sim.chapterId === 'work-energy'
                          ? 'Work & Energy Lab'
                          : sim.chapterId === 'common-forces'
                            ? 'Common Forces Lab'
                            : sim.chapterId === 'dynamics'
                              ? "Newton's Laws Lab"
                              : sim.chapterId === 'circular-motion'
                                ? 'Circular Motion Lab'
                                : sim.chapterId === 'kinematics-2d'
                                  ? '2D Kinematics Lab'
                                  : sim.chapterId === 'kinematics'
                                    ? '1D Kinematics Lab'
                                    : 'Vector Lab'}
                  </span>
                  <span className="font-mono text-blue-700 font-medium">{sim.dimension}</span>
                </div>
                <h3 className="text-base font-bold text-slate-900 mt-1.5">{sim.title}</h3>
                <p className="text-xs text-slate-600 mt-1.5 leading-relaxed line-clamp-3">
                  {sim.summary}
                </p>
              </div>
              <span className="text-xs font-semibold text-blue-600 inline-flex items-center gap-1">
                Launch simulation <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </span>
            </button>
          ))}
        </div>
      </section>

      {/* RECENTLY EXPLORED SIMULATIONS (if any) */}
      {recentSims.length > 0 && (
        <section className="space-y-3">
          <h2 className="text-lg font-bold text-slate-900">Recently Explored Simulations</h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {recentSims.slice(0, 3).map((sim) => (
              <button
                key={sim.id}
                type="button"
                onClick={() => onNavigate('simulations', { simId: sim.id })}
                className="text-left bg-white border border-slate-200 hover:border-blue-300 rounded-xl px-4 py-3 flex items-center justify-between gap-3 transition-colors"
              >
                <div>
                  <div className="text-sm font-semibold text-slate-900">{sim.title}</div>
                  <div className="text-xs text-slate-500 mt-0.5">{sim.dimension} Interactive Lab</div>
                </div>
                <ArrowRight className="w-4 h-4 text-slate-400 shrink-0" aria-hidden="true" />
              </button>
            ))}
          </div>
        </section>
      )}

      {/* AVAILABLE SUBJECTS & POPULAR CHAPTERS */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-7 space-y-4">
          <div className="flex items-end justify-between">
            <h2 className="text-xl font-bold text-slate-900">Physics Subjects</h2>
            <button
              type="button"
              onClick={() => onNavigate('explore')}
              className="text-sm font-medium text-blue-600 hover:text-blue-700"
            >
              Explore curriculum
            </button>
          </div>
          <div className="space-y-3">
            {SUBJECTS.map((sub) => {
              const available = sub.status === 'available';
              return (
                <div
                  key={sub.id}
                  className="bg-white border border-slate-200 rounded-xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                >
                  <div>
                    <div className="flex items-center gap-2 text-xs text-slate-500">
                      <span>{available ? 'Available Now' : 'Coming Soon'}</span>
                      <span aria-hidden="true">·</span>
                      <span>
                        {available
                          ? `${sub.chapterIds.length} active ${sub.chapterIds.length === 1 ? 'chapter' : 'chapters'}`
                          : 'Planned module'}
                      </span>
                    </div>
                    <h3 className="text-base font-bold text-slate-900 mt-1">{sub.title}</h3>
                    <p className="text-xs text-slate-600 mt-1 leading-relaxed">{sub.description}</p>
                  </div>
                  {available ? (
                    <button
                      type="button"
                      onClick={() => onNavigate('subject', { subjectId: sub.id })}
                      className="px-4 py-2 rounded-lg bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold transition-colors whitespace-nowrap shrink-0"
                    >
                      Open Subject
                    </button>
                  ) : (
                    <span className="text-xs font-medium text-slate-400 whitespace-nowrap shrink-0">
                      In development
                    </span>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        <div className="lg:col-span-5 space-y-4">
          <h2 className="text-xl font-bold text-slate-900">Popular Chapters</h2>
          <div className="bg-white border border-slate-200 rounded-xl divide-y divide-slate-100">
            {CHAPTERS.map((ch) => (
              <div key={ch.id} className="p-4 flex items-center justify-between gap-3">
                <div className="min-w-0">
                  <div className="text-xs text-slate-500">
                    {SUBJECTS.find((s) => s.id === ch.subjectId)?.title ?? 'Physics'} · Chapter {ch.number}
                  </div>
                  <div className="text-sm font-bold text-slate-900 mt-0.5">{ch.title}</div>
                  <div className="text-xs text-slate-600 mt-0.5 line-clamp-1">{ch.summary}</div>
                </div>
                {ch.status === 'available' ? (
                  <button
                    type="button"
                    onClick={() => onNavigate('chapter', { chapterId: ch.id })}
                    className="px-3 py-1.5 rounded-lg bg-slate-900 hover:bg-slate-800 text-white text-xs font-medium whitespace-nowrap shrink-0"
                  >
                    Explore
                  </button>
                ) : (
                  <span className="text-xs text-slate-400 whitespace-nowrap shrink-0">Soon</span>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* HOW PHYSICSKIT WORKS */}
      <section className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 space-y-6">
        <div className="max-w-2xl">
          <h2 className="text-xl font-bold text-slate-900">How PhysicsKit Works</h2>
          <p className="text-sm text-slate-600 mt-1">
            Every chapter connects physical intuition, real-time mathematics, and guided problem solving.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="space-y-2">
            <BookOpen className="w-5 h-5 text-blue-600" aria-hidden="true" />
            <h3 className="text-sm font-bold text-slate-900">01. Concept & Intuition</h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              Structured topics explain the physical meaning behind every law before introducing symbols.
            </p>
          </div>
          <div className="space-y-2">
            <FlaskConical className="w-5 h-5 text-blue-600" aria-hidden="true" />
            <h3 className="text-sm font-bold text-slate-900">02. Live Parameter Lab</h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              Drag vectors in 2D and 3D space while equations and numerical projections update instantly.
            </p>
          </div>
          <div className="space-y-2">
            <GraduationCap className="w-5 h-5 text-blue-600" aria-hidden="true" />
            <h3 className="text-sm font-bold text-slate-900">03. Practice & Mastery</h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              Test understanding across conceptual, numerical, and diagram questions with worked explanations.
            </p>
          </div>
          <div className="space-y-2">
            <MessageSquare className="w-5 h-5 text-blue-600" aria-hidden="true" />
            <h3 className="text-sm font-bold text-slate-900">04. AI Physics Tutor</h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              Ask topic-aware questions for Socratic hints, equation walkthroughs, or extra practice problems.
            </p>
          </div>
        </div>

        <div className="pt-4 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3 text-xs text-slate-500">
          <span className="inline-flex items-center gap-1.5">
            <Layers className="w-4 h-4 text-slate-400" aria-hidden="true" />
            Modular architecture ready for Kinematics, Dynamics, E&M, Waves, Thermodynamics & Modern Physics.
          </span>
          <button
            type="button"
            onClick={() => onNavigate('explore')}
            className="inline-flex items-center gap-1 text-blue-600 font-medium hover:underline"
          >
            <Compass className="w-3.5 h-3.5" aria-hidden="true" />
            Browse curriculum tree
          </button>
        </div>
      </section>
    </div>
  );
}
