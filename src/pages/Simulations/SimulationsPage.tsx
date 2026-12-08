import { BookOpen, MessageSquare } from 'lucide-react';
import { TOPICS, getChapterById, getSimulationById, getSubjectById } from '../../content/registry';
import type { AppRoute, SimulationId } from '../../types/physics';
import { VectorLab } from '../../simulations/vector/VectorLab';
import { KinematicsLab } from '../../simulations/kinematics/KinematicsLab';
import { Kinematics2DLab } from '../../simulations/kinematics2d/Kinematics2DLab';
import { CircularMotionLab } from '../../simulations/circular/CircularMotionLab';
import { NewtonsLawsLab } from '../../simulations/newtonsLaws/NewtonsLawsLab';
import { CommonForcesLab } from '../../simulations/commonForces/CommonForcesLab';
import { WorkEnergyLab } from '../../simulations/workEnergy/WorkEnergyLab';
import { MomentumLab } from '../../simulations/momentum/MomentumLab';
import { RotationalLab } from '../../simulations/rotational/RotationalLab';
import { TorqueAngularLab } from '../../simulations/torqueAngular/TorqueAngularLab';
import { MomentOfInertiaLab } from '../../simulations/momentOfInertia/MomentOfInertiaLab';
import { RigidBodyLab } from '../../simulations/rigidBody/RigidBodyLab';
import { StaticsLab } from '../../simulations/statics/StaticsLab';
import { ElasticityLab } from '../../simulations/elasticity/ElasticityLab';
import { GravitationLab } from '../../simulations/gravitation/GravitationLab';
import { CentralForceLab } from '../../simulations/centralForce/CentralForceLab';
import { OrbitalMechanicsLab } from '../../simulations/orbitalMechanics/OrbitalMechanicsLab';
import { ShmLab } from '../../simulations/shm/ShmLab';
import { DampedForcedLab } from '../../simulations/dampedForced/DampedForcedLab';
import { CoupledOscillationsLab } from '../../simulations/coupledOscillations/CoupledOscillationsLab';
import { MechanicalWavesLab } from '../../simulations/mechanicalWaves/MechanicalWavesLab';
import { AcceleratingFramesLab } from '../../simulations/acceleratingFrames/AcceleratingFramesLab';
import { CalculusVariationsLab } from '../../simulations/calculusVariations/CalculusVariationsLab';
import { LagrangianMechanicsLab } from '../../simulations/lagrangianMechanics/LagrangianMechanicsLab';
import { SymmetryConservationLab } from '../../simulations/symmetryConservation/SymmetryConservationLab';
import { HamiltonianMechanicsLab } from '../../simulations/hamiltonianMechanics/HamiltonianMechanicsLab';
import { PerturbationTheoryLab } from '../../simulations/perturbationTheory/PerturbationTheoryLab';
import { NonlinearDynamicsLab } from '../../simulations/nonlinearDynamics/NonlinearDynamicsLab';
import { ContinuumMechanicsLab } from '../../simulations/continuumMechanics/ContinuumMechanicsLab';
import { SpecialRelativityLab } from '../../simulations/specialRelativity/SpecialRelativityLab';
import { StatisticalMechanicsLab } from '../../simulations/statisticalMechanics/StatisticalMechanicsLab';
import { NumericalMethodsLab } from '../../simulations/numericalMethods/NumericalMethodsLab';
import { MolecularDynamicsLab } from '../../simulations/molecularDynamics/MolecularDynamicsLab';
import { CelestialMechanicsLab } from '../../simulations/celestialMechanics/CelestialMechanicsLab';
import { AdvancedRigidBodyLab } from '../../simulations/advancedRigidBody/AdvancedRigidBodyLab';
import { ContactImpactLab } from '../../simulations/contactImpact/ContactImpactLab';
import { OscillatingCoupledLab } from '../../simulations/oscillatingCoupled/OscillatingCoupledLab';
import { VariationalGeometricLab } from '../../simulations/variationalGeometric/VariationalGeometricLab';
import { EmIntroLab } from '../../simulations/emIntro/EmIntroLab';
import { EmMathToolsLab } from '../../simulations/emMathTools/EmMathToolsLab';
import { EmCoulombLab } from '../../simulations/emCoulomb/EmCoulombLab';
import { EmElectricFieldLab } from '../../simulations/emElectricField/EmElectricFieldLab';

interface SimulationsPageProps {
  activeSimId: SimulationId;
  onChangeSimId: (id: SimulationId) => void;
  onNavigate: (
    route: AppRoute,
    params?: { subjectId?: string; chapterId?: string; topicId?: string; simId?: SimulationId; tutorTopic?: string },
  ) => void;
}

export function SimulationsPage({ activeSimId, onChangeSimId, onNavigate }: SimulationsPageProps) {
  const simConfig = getSimulationById(activeSimId);
  const activeChapterId =
    simConfig?.chapterId === 'em-electric-field'
      ? 'em-electric-field'
      : simConfig?.chapterId === 'em-coulomb'
      ? 'em-coulomb'
      : simConfig?.chapterId === 'em-math-tools'
      ? 'em-math-tools'
      : simConfig?.chapterId === 'em-intro'
      ? 'em-intro'
      : simConfig?.chapterId === 'variational-geometric-mechanics'
      ? 'variational-geometric-mechanics'
      : simConfig?.chapterId === 'oscillating-coupled-mechanics'
      ? 'oscillating-coupled-mechanics'
      : simConfig?.chapterId === 'contact-impact-mechanics'
      ? 'contact-impact-mechanics'
      : simConfig?.chapterId === 'advanced-rigid-body-dynamics'
      ? 'advanced-rigid-body-dynamics'
      : simConfig?.chapterId === 'celestial-mechanics'
      ? 'celestial-mechanics'
      : simConfig?.chapterId === 'molecular-dynamics'
      ? 'molecular-dynamics'
      : simConfig?.chapterId === 'numerical-methods'
      ? 'numerical-methods'
      : simConfig?.chapterId === 'statistical-mechanics'
      ? 'statistical-mechanics'
      : simConfig?.chapterId === 'special-relativity'
      ? 'special-relativity'
      : simConfig?.chapterId === 'continuum-mechanics'
      ? 'continuum-mechanics'
      : simConfig?.chapterId === 'nonlinear-dynamics-chaos'
      ? 'nonlinear-dynamics-chaos'
      : simConfig?.chapterId === 'perturbation-theory'
      ? 'perturbation-theory'
      : simConfig?.chapterId === 'hamiltonian-mechanics'
      ? 'hamiltonian-mechanics'
      : simConfig?.chapterId === 'symmetry-conservation'
      ? 'symmetry-conservation'
      : simConfig?.chapterId === 'lagrangian-mechanics'
      ? 'lagrangian-mechanics'
      : simConfig?.chapterId === 'calculus-of-variations'
      ? 'calculus-of-variations'
      : simConfig?.chapterId === 'accelerating-frames'
      ? 'accelerating-frames'
      : simConfig?.chapterId === 'mechanical-waves'
      ? 'mechanical-waves'
      : simConfig?.chapterId === 'coupled-oscillations'
      ? 'coupled-oscillations'
      : simConfig?.chapterId === 'damped-forced-oscillations'
      ? 'damped-forced-oscillations'
      : simConfig?.chapterId === 'oscillations'
      ? 'oscillations'
      : simConfig?.chapterId === 'orbital-mechanics'
      ? 'orbital-mechanics'
      : simConfig?.chapterId === 'central-force-motion'
      ? 'central-force-motion'
      : simConfig?.chapterId === 'gravitation'
      ? 'gravitation'
      : simConfig?.chapterId === 'elasticity'
      ? 'elasticity'
      : simConfig?.chapterId === 'statics'
      ? 'statics'
      : simConfig?.chapterId === 'rigid-body-dynamics'
      ? 'rigid-body-dynamics'
      : simConfig?.chapterId === 'moment-of-inertia'
        ? 'moment-of-inertia'
        : simConfig?.chapterId === 'torque-angular-momentum'
          ? 'torque-angular-momentum'
          : simConfig?.chapterId === 'rotational-motion'
            ? 'rotational-motion'
            : simConfig?.chapterId === 'momentum'
              ? 'momentum'
              : simConfig?.chapterId === 'work-energy'
                ? 'work-energy'
                : simConfig?.chapterId === 'common-forces'
                  ? 'common-forces'
                  : simConfig?.chapterId === 'dynamics'
                    ? 'dynamics'
                    : simConfig?.chapterId === 'circular-motion'
                      ? 'circular-motion'
                      : simConfig?.chapterId === 'kinematics-2d'
                        ? 'kinematics-2d'
                        : simConfig?.chapterId === 'kinematics'
                          ? 'kinematics'
                          : 'vectors';
  const activeChapter = getChapterById(activeChapterId);
  const activeSubjectTitle =
    getSubjectById(activeChapter?.subjectId ?? 'classical-mechanics')?.title ?? 'Classical Mechanics';
  const labHeading =
    activeChapterId === 'em-electric-field'
      ? 'Interactive Electric Field Lab'
      : activeChapterId === 'em-coulomb'
      ? "Interactive Electric Charge & Coulomb's Law Lab"
      : activeChapterId === 'em-math-tools'
      ? 'Interactive E&M Mathematical Tools Lab'
      : activeChapterId === 'em-intro'
      ? 'Interactive Introduction to E&M Lab'
      : activeChapterId === 'variational-geometric-mechanics'
      ? 'Interactive Variational & Geometric Mechanics Lab'
      : activeChapterId === 'oscillating-coupled-mechanics'
      ? 'Interactive Oscillating & Coupled Systems Lab'
      : activeChapterId === 'contact-impact-mechanics'
      ? 'Interactive Contact and Impact Mechanics Lab'
      : activeChapterId === 'advanced-rigid-body-dynamics'
      ? 'Interactive Advanced Rigid-Body Dynamics Lab'
      : activeChapterId === 'celestial-mechanics'
      ? 'Interactive Celestial Mechanics Lab'
      : activeChapterId === 'molecular-dynamics'
      ? 'Interactive Classical Molecular Dynamics Lab'
      : activeChapterId === 'numerical-methods'
      ? 'Interactive Numerical Methods Lab'
      : activeChapterId === 'statistical-mechanics'
      ? 'Interactive Statistical Mechanics Lab'
      : activeChapterId === 'special-relativity'
      ? 'Interactive Special Relativity Lab'
      : activeChapterId === 'continuum-mechanics'
      ? 'Interactive Continuum Mechanics Lab'
      : activeChapterId === 'nonlinear-dynamics-chaos'
      ? 'Interactive Nonlinear Dynamics & Chaos Lab'
      : activeChapterId === 'perturbation-theory'
      ? 'Interactive Perturbation Theory Lab'
      : activeChapterId === 'hamiltonian-mechanics'
      ? 'Interactive Hamiltonian Mechanics Lab'
      : activeChapterId === 'symmetry-conservation'
      ? 'Interactive Symmetry & Conservation Laws Lab'
      : activeChapterId === 'lagrangian-mechanics'
      ? 'Interactive Lagrangian Mechanics Lab'
      : activeChapterId === 'calculus-of-variations'
      ? 'Interactive Calculus of Variations Lab'
      : activeChapterId === 'accelerating-frames'
      ? 'Interactive Dynamics in Accelerating Frames Lab'
      : activeChapterId === 'mechanical-waves'
      ? 'Interactive Mechanical Waves Lab'
      : activeChapterId === 'coupled-oscillations'
      ? 'Interactive Coupled Oscillations & Normal Modes Lab'
      : activeChapterId === 'damped-forced-oscillations'
      ? 'Interactive Damped & Forced Oscillations Lab'
      : activeChapterId === 'oscillations'
      ? 'Interactive Simple Harmonic Motion Lab'
      : activeChapterId === 'orbital-mechanics'
      ? 'Interactive Keplerian & Orbital Mechanics Lab'
      : activeChapterId === 'central-force-motion'
      ? 'Interactive Central-Force Motion Lab'
      : activeChapterId === 'gravitation'
      ? 'Interactive Newtonian Gravitation Lab'
      : activeChapterId === 'elasticity'
      ? 'Interactive Elasticity & Deformation Lab'
      : activeChapterId === 'statics'
      ? 'Interactive Statics Lab'
      : activeChapterId === 'rigid-body-dynamics'
      ? 'Interactive Rigid-Body Dynamics Lab'
      : activeChapterId === 'moment-of-inertia'
        ? 'Interactive Moment of Inertia Lab'
        : activeChapterId === 'torque-angular-momentum'
          ? 'Interactive Torque & Angular Momentum Lab'
          : activeChapterId === 'rotational-motion'
            ? 'Interactive Rotational Kinematics Lab'
            : activeChapterId === 'momentum'
              ? 'Interactive Momentum & Collisions Lab'
              : activeChapterId === 'work-energy'
                ? 'Interactive Work, Energy & Power Lab'
                : activeChapterId === 'common-forces'
                  ? 'Interactive Common Forces Lab'
                  : activeChapterId === 'dynamics'
                    ? "Interactive Newton's Laws Lab"
                    : activeChapterId === 'circular-motion'
                      ? 'Interactive Circular Motion Lab'
                      : activeChapterId === 'kinematics-2d'
                        ? 'Interactive 2D Kinematics Lab'
                        : activeChapterId === 'kinematics'
                          ? 'Interactive 1D Kinematics Lab'
                          : 'Interactive Vector Lab';

  const handleNavigateTopicTitle = (topicTitle: string) => {
    const matched = TOPICS.find((t) => t.title.toLowerCase() === topicTitle.toLowerCase());
    if (matched) {
      onNavigate('chapter', { chapterId: matched.chapterId, topicId: matched.id });
    } else {
      onNavigate('chapter', { chapterId: activeChapterId });
    }
  };

  return (
    <div className="max-w-[1400px] mx-auto px-4 sm:px-6 py-6 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <div className="text-xs font-semibold text-blue-600">
            {activeSubjectTitle} · Chapter {activeChapter?.number ?? 1}: {activeChapter?.title ?? 'Vectors'}
          </div>
          <h1 className="text-2xl font-bold text-slate-900">{labHeading}</h1>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="inline-flex flex-wrap items-center p-1 rounded-lg bg-slate-100" role="group" aria-label="Simulation chapter lab">
            <button
              type="button"
              onClick={() => onChangeSimId('representation')}
              className={`px-3 py-1 rounded-md text-xs font-semibold transition-colors whitespace-nowrap ${
                activeChapterId === 'vectors' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Ch. 1 · Vector Lab
            </button>
            <button
              type="button"
              onClick={() => onChangeSimId('kinematics-motion')}
              className={`px-3 py-1 rounded-md text-xs font-semibold transition-colors whitespace-nowrap ${
                activeChapterId === 'kinematics' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Ch. 2 · 1D Kinematics
            </button>
            <button
              type="button"
              onClick={() => onChangeSimId('kinematics2d-projectile')}
              className={`px-3 py-1 rounded-md text-xs font-semibold transition-colors whitespace-nowrap ${
                activeChapterId === 'kinematics-2d' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Ch. 3 · 2D Kinematics
            </button>
            <button
              type="button"
              onClick={() => onChangeSimId('circular-polar-vectors')}
              className={`px-3 py-1 rounded-md text-xs font-semibold transition-colors whitespace-nowrap ${
                activeChapterId === 'circular-motion' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Ch. 4 · Circular Motion
            </button>
            <button
              type="button"
              onClick={() => onChangeSimId('newton-force-mass')}
              className={`px-3 py-1 rounded-md text-xs font-semibold transition-colors whitespace-nowrap ${
                activeChapterId === 'dynamics' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Ch. 5 · Newton&apos;s Laws
            </button>
            <button
              type="button"
              onClick={() => onChangeSimId('forces-gravity-tension')}
              className={`px-3 py-1 rounded-md text-xs font-semibold transition-colors whitespace-nowrap ${
                activeChapterId === 'common-forces' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Ch. 6 · Common Forces
            </button>
            <button
              type="button"
              onClick={() => onChangeSimId('energy-work-theorem')}
              className={`px-3 py-1 rounded-md text-xs font-semibold transition-colors whitespace-nowrap ${
                activeChapterId === 'work-energy' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Ch. 7 · Work &amp; Energy
            </button>
            <button
              type="button"
              onClick={() => onChangeSimId('momentum-impulse-conservation')}
              className={`px-3 py-1 rounded-md text-xs font-semibold transition-colors whitespace-nowrap ${
                activeChapterId === 'momentum' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Ch. 8 · Momentum
            </button>
            <button
              type="button"
              onClick={() => onChangeSimId('rotational-angular-kinematics')}
              className={`px-3 py-1 rounded-md text-xs font-semibold transition-colors whitespace-nowrap ${
                activeChapterId === 'rotational-motion' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Ch. 9 · Rotational
            </button>
            <button
              type="button"
              onClick={() => onChangeSimId('torque-moment-arm')}
              className={`px-3 py-1 rounded-md text-xs font-semibold transition-colors whitespace-nowrap ${
                activeChapterId === 'torque-angular-momentum' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Ch. 10 · Torque &amp; L
            </button>
            <button
              type="button"
              onClick={() => onChangeSimId('inertia-discrete-continuous')}
              className={`px-3 py-1 rounded-md text-xs font-semibold transition-colors whitespace-nowrap ${
                activeChapterId === 'moment-of-inertia' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Ch. 11 · Moment of Inertia
            </button>
            <button
              type="button"
              onClick={() => onChangeSimId('rb-translation-rolling')}
              className={`px-3 py-1 rounded-md text-xs font-semibold transition-colors whitespace-nowrap ${
                activeChapterId === 'rigid-body-dynamics' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Ch. 12 · Rigid-Body
            </button>
            <button
              type="button"
              onClick={() => onChangeSimId('statics-concurrent-couples')}
              className={`px-3 py-1 rounded-md text-xs font-semibold transition-colors whitespace-nowrap ${
                activeChapterId === 'statics' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Ch. 13 · Statics
            </button>
            <button
              type="button"
              onClick={() => onChangeSimId('elasticity-stress-poisson')}
              className={`px-3 py-1 rounded-md text-xs font-semibold transition-colors whitespace-nowrap ${
                activeChapterId === 'elasticity' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Ch. 14 · Elasticity
            </button>
            <button
              type="button"
              onClick={() => onChangeSimId('grav-universal-field')}
              className={`px-3 py-1 rounded-md text-xs font-semibold transition-colors whitespace-nowrap ${
                activeChapterId === 'gravitation' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Ch. 15 · Gravitation
            </button>
            <button
              type="button"
              onClick={() => onChangeSimId('cf-areal-effective')}
              className={`px-3 py-1 rounded-md text-xs font-semibold transition-colors whitespace-nowrap ${
                activeChapterId === 'central-force-motion' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Ch. 16 · Central Force
            </button>
            <button
              type="button"
              onClick={() => onChangeSimId('orb-two-body-kepler')}
              className={`px-3 py-1 rounded-md text-xs font-semibold transition-colors whitespace-nowrap ${
                activeChapterId === 'orbital-mechanics' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Ch. 17 · Orbital Mechanics
            </button>
            <button
              type="button"
              onClick={() => onChangeSimId('shm-kinematics-energy')}
              className={`px-3 py-1 rounded-md text-xs font-semibold transition-colors whitespace-nowrap ${
                activeChapterId === 'oscillations' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Ch. 18 · SHM
            </button>
            <button
              type="button"
              onClick={() => onChangeSimId('df-damped-regimes')}
              className={`px-3 py-1 rounded-md text-xs font-semibold transition-colors whitespace-nowrap ${
                activeChapterId === 'damped-forced-oscillations' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Ch. 19 · Damped &amp; Forced
            </button>
            <button
              type="button"
              onClick={() => onChangeSimId('co-two-spring-modes')}
              className={`px-3 py-1 rounded-md text-xs font-semibold transition-colors whitespace-nowrap ${
                activeChapterId === 'coupled-oscillations' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Ch. 20 · Coupled
            </button>
            <button
              type="button"
              onClick={() => onChangeSimId('mw-traveling-string')}
              className={`px-3 py-1 rounded-md text-xs font-semibold transition-colors whitespace-nowrap ${
                activeChapterId === 'mechanical-waves' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Ch. 21 · Waves
            </button>
            <button
              type="button"
              onClick={() => onChangeSimId('af-translating-elevator')}
              className={`px-3 py-1 rounded-md text-xs font-semibold transition-colors whitespace-nowrap ${
                activeChapterId === 'accelerating-frames' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Ch. 22 · Accel. Frames
            </button>
            <button
              type="button"
              onClick={() => onChangeSimId('cv-functionals-variation')}
              className={`px-3 py-1 rounded-md text-xs font-semibold transition-colors whitespace-nowrap ${
                activeChapterId === 'calculus-of-variations' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Ch. 23 · Calc. Variations
            </button>
            <button
              type="button"
              onClick={() => onChangeSimId('lm-coords-virtual-work')}
              className={`px-3 py-1 rounded-md text-xs font-semibold transition-colors whitespace-nowrap ${
                activeChapterId === 'lagrangian-mechanics' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Ch. 24 · Lagrangian
            </button>
            <button
              type="button"
              onClick={() => onChangeSimId('sc-continuous-noether')}
              className={`px-3 py-1 rounded-md text-xs font-semibold transition-colors whitespace-nowrap ${
                activeChapterId === 'symmetry-conservation' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Ch. 25 · Symmetry
            </button>
            <button
              type="button"
              onClick={() => onChangeSimId('hm-phase-portrait')}
              className={`px-3 py-1 rounded-md text-xs font-semibold transition-colors whitespace-nowrap ${
                activeChapterId === 'hamiltonian-mechanics' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Ch. 26 · Hamiltonian
            </button>
            <button
              type="button"
              onClick={() => onChangeSimId('pt-regular-secular')}
              className={`px-3 py-1 rounded-md text-xs font-semibold transition-colors whitespace-nowrap ${
                activeChapterId === 'perturbation-theory' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Ch. 27 · Perturbation
            </button>
            <button
              type="button"
              onClick={() => onChangeSimId('nd-phase-stability')}
              className={`px-3 py-1 rounded-md text-xs font-semibold transition-colors whitespace-nowrap ${
                activeChapterId === 'nonlinear-dynamics-chaos' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Ch. 28 · Nonlinear &amp; Chaos
            </button>
            <button
              type="button"
              onClick={() => onChangeSimId('cm-kinematics-strain')}
              className={`px-3 py-1 rounded-md text-xs font-semibold transition-colors whitespace-nowrap ${
                activeChapterId === 'continuum-mechanics' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Ch. 29 · Continuum
            </button>
            <button
              type="button"
              onClick={() => onChangeSimId('sr-lorentz-minkowski')}
              className={`px-3 py-1 rounded-md text-xs font-semibold transition-colors whitespace-nowrap ${
                activeChapterId === 'special-relativity' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Ch. 30 · Relativity
            </button>
            <button
              type="button"
              onClick={() => onChangeSimId('sm-phase-liouville')}
              className={`px-3 py-1 rounded-md text-xs font-semibold transition-colors whitespace-nowrap ${
                activeChapterId === 'statistical-mechanics' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Ch. 31 · Stat. Mech.
            </button>
            <button
              type="button"
              onClick={() => onChangeSimId('nm-euler-rk4')}
              className={`px-3 py-1 rounded-md text-xs font-semibold transition-colors whitespace-nowrap ${
                activeChapterId === 'numerical-methods' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Ch. 32 · Numerical
            </button>
            <button
              type="button"
              onClick={() => onChangeSimId('md-lennard-jones-forces')}
              className={`px-3 py-1 rounded-md text-xs font-semibold transition-colors whitespace-nowrap ${
                activeChapterId === 'molecular-dynamics' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Ch. 33 · Molecular Dyn.
            </button>
            <button
              type="button"
              onClick={() => onChangeSimId('cel-nbody-three-body')}
              className={`px-3 py-1 rounded-md text-xs font-semibold transition-colors whitespace-nowrap ${
                activeChapterId === 'celestial-mechanics' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Ch. 34 · Celestial Mech.
            </button>
            <button
              type="button"
              onClick={() => onChangeSimId('arg-attitude-kinematics')}
              className={`px-3 py-1 rounded-md text-xs font-semibold transition-colors whitespace-nowrap ${
                activeChapterId === 'advanced-rigid-body-dynamics' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Ch. 35 · Adv. Rigid-Body
            </button>
            <button
              type="button"
              onClick={() => onChangeSimId('cim-unilateral-friction')}
              className={`px-3 py-1 rounded-md text-xs font-semibold transition-colors whitespace-nowrap ${
                activeChapterId === 'contact-impact-mechanics' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Ch. 36 · Contact &amp; Impact
            </button>
            <button
              type="button"
              onClick={() => onChangeSimId('ocm-mathieu-parametric')}
              className={`px-3 py-1 rounded-md text-xs font-semibold transition-colors whitespace-nowrap ${
                activeChapterId === 'oscillating-coupled-mechanics' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Ch. 37 · Osc. &amp; Coupled
            </button>
            <button
              type="button"
              onClick={() => onChangeSimId('vgm-action-geodesics')}
              className={`px-3 py-1 rounded-md text-xs font-semibold transition-colors whitespace-nowrap ${
                activeChapterId === 'variational-geometric-mechanics' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Ch. 38 · Variational &amp; Geom.
            </button>
            <button
              type="button"
              onClick={() => onChangeSimId('em-intro-charge-conservation')}
              className={`px-3 py-1 rounded-md text-xs font-semibold transition-colors whitespace-nowrap ${
                activeChapterId === 'em-intro' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              E&amp;M Ch. 1 · Intro
            </button>
            <button
              type="button"
              onClick={() => onChangeSimId('em-math-vector-calculus')}
              className={`px-3 py-1 rounded-md text-xs font-semibold transition-colors whitespace-nowrap ${
                activeChapterId === 'em-math-tools' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              E&amp;M Ch. 2 · Math Tools
            </button>
            <button
              type="button"
              onClick={() => onChangeSimId('em-coulomb-charge-charging')}
              className={`px-3 py-1 rounded-md text-xs font-semibold transition-colors whitespace-nowrap ${
                activeChapterId === 'em-coulomb' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              E&amp;M Ch. 3 · Coulomb
            </button>
            <button
              type="button"
              onClick={() => onChangeSimId('em-ef-point-superposition')}
              className={`px-3 py-1 rounded-md text-xs font-semibold transition-colors whitespace-nowrap ${
                activeChapterId === 'em-electric-field' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              E&amp;M Ch. 4 · Electric Field
            </button>
          </div>

          <button
            type="button"
            onClick={() => onNavigate('chapter', { chapterId: activeChapterId })}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-200 bg-white hover:bg-slate-50 text-xs font-medium text-slate-700"
          >
            <BookOpen className="w-3.5 h-3.5 text-slate-500" aria-hidden="true" />
            <span>{activeChapter?.title ?? 'Chapter'}</span>
          </button>
          <button
            type="button"
            onClick={() =>
              onNavigate('tutor', {
                subjectId: activeChapter?.subjectId ?? 'classical-mechanics',
                chapterId: activeChapterId,
                tutorTopic: simConfig?.title ?? activeChapter?.title ?? activeSubjectTitle,
              })
            }
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-200 bg-white hover:bg-slate-50 text-xs font-medium text-slate-700"
          >
            <MessageSquare className="w-3.5 h-3.5 text-blue-600" aria-hidden="true" />
            <span>Ask AI Tutor</span>
          </button>
        </div>
      </div>

      {activeChapterId === 'em-electric-field' ? (
        <EmElectricFieldLab
          activeSimId={activeSimId}
          onChangeSimId={onChangeSimId}
          onNavigateTopicTitle={handleNavigateTopicTitle}
        />
      ) : activeChapterId === 'em-coulomb' ? (
        <EmCoulombLab
          activeSimId={activeSimId}
          onChangeSimId={onChangeSimId}
          onNavigateTopicTitle={handleNavigateTopicTitle}
        />
      ) : activeChapterId === 'em-math-tools' ? (
        <EmMathToolsLab
          activeSimId={activeSimId}
          onChangeSimId={onChangeSimId}
          onNavigateTopicTitle={handleNavigateTopicTitle}
        />
      ) : activeChapterId === 'em-intro' ? (
        <EmIntroLab
          activeSimId={activeSimId}
          onChangeSimId={onChangeSimId}
          onNavigateTopicTitle={handleNavigateTopicTitle}
        />
      ) : activeChapterId === 'variational-geometric-mechanics' ? (
        <VariationalGeometricLab
          activeSimId={activeSimId}
          onChangeSimId={onChangeSimId}
          onNavigateTopicTitle={handleNavigateTopicTitle}
        />
      ) : activeChapterId === 'oscillating-coupled-mechanics' ? (
        <OscillatingCoupledLab
          activeSimId={activeSimId}
          onChangeSimId={onChangeSimId}
          onNavigateTopicTitle={handleNavigateTopicTitle}
        />
      ) : activeChapterId === 'contact-impact-mechanics' ? (
        <ContactImpactLab
          activeSimId={activeSimId}
          onChangeSimId={onChangeSimId}
          onNavigateTopicTitle={handleNavigateTopicTitle}
        />
      ) : activeChapterId === 'advanced-rigid-body-dynamics' ? (
        <AdvancedRigidBodyLab
          activeSimId={activeSimId}
          onChangeSimId={onChangeSimId}
          onNavigateTopicTitle={handleNavigateTopicTitle}
        />
      ) : activeChapterId === 'celestial-mechanics' ? (
        <CelestialMechanicsLab
          activeSimId={activeSimId}
          onChangeSimId={onChangeSimId}
          onNavigateTopicTitle={handleNavigateTopicTitle}
        />
      ) : activeChapterId === 'molecular-dynamics' ? (
        <MolecularDynamicsLab
          activeSimId={activeSimId}
          onChangeSimId={onChangeSimId}
          onNavigateTopicTitle={handleNavigateTopicTitle}
        />
      ) : activeChapterId === 'numerical-methods' ? (
        <NumericalMethodsLab
          activeSimId={activeSimId}
          onChangeSimId={onChangeSimId}
          onNavigateTopicTitle={handleNavigateTopicTitle}
        />
      ) : activeChapterId === 'statistical-mechanics' ? (
        <StatisticalMechanicsLab
          activeSimId={activeSimId}
          onChangeSimId={onChangeSimId}
          onNavigateTopicTitle={handleNavigateTopicTitle}
        />
      ) : activeChapterId === 'special-relativity' ? (
        <SpecialRelativityLab
          activeSimId={activeSimId}
          onChangeSimId={onChangeSimId}
          onNavigateTopicTitle={handleNavigateTopicTitle}
        />
      ) : activeChapterId === 'continuum-mechanics' ? (
        <ContinuumMechanicsLab
          activeSimId={activeSimId}
          onChangeSimId={onChangeSimId}
          onNavigateTopicTitle={handleNavigateTopicTitle}
        />
      ) : activeChapterId === 'nonlinear-dynamics-chaos' ? (
        <NonlinearDynamicsLab
          activeSimId={activeSimId}
          onChangeSimId={onChangeSimId}
          onNavigateTopicTitle={handleNavigateTopicTitle}
        />
      ) : activeChapterId === 'perturbation-theory' ? (
        <PerturbationTheoryLab
          activeSimId={activeSimId}
          onChangeSimId={onChangeSimId}
          onNavigateTopicTitle={handleNavigateTopicTitle}
        />
      ) : activeChapterId === 'hamiltonian-mechanics' ? (
        <HamiltonianMechanicsLab
          activeSimId={activeSimId}
          onChangeSimId={onChangeSimId}
          onNavigateTopicTitle={handleNavigateTopicTitle}
        />
      ) : activeChapterId === 'symmetry-conservation' ? (
        <SymmetryConservationLab
          activeSimId={activeSimId}
          onChangeSimId={onChangeSimId}
          onNavigateTopicTitle={handleNavigateTopicTitle}
        />
      ) : activeChapterId === 'lagrangian-mechanics' ? (
        <LagrangianMechanicsLab
          activeSimId={activeSimId}
          onChangeSimId={onChangeSimId}
          onNavigateTopicTitle={handleNavigateTopicTitle}
        />
      ) : activeChapterId === 'calculus-of-variations' ? (
        <CalculusVariationsLab
          activeSimId={activeSimId}
          onChangeSimId={onChangeSimId}
          onNavigateTopicTitle={handleNavigateTopicTitle}
        />
      ) : activeChapterId === 'accelerating-frames' ? (
        <AcceleratingFramesLab
          activeSimId={activeSimId}
          onChangeSimId={onChangeSimId}
          onNavigateTopicTitle={handleNavigateTopicTitle}
        />
      ) : activeChapterId === 'mechanical-waves' ? (
        <MechanicalWavesLab
          activeSimId={activeSimId}
          onChangeSimId={onChangeSimId}
          onNavigateTopicTitle={handleNavigateTopicTitle}
        />
      ) : activeChapterId === 'coupled-oscillations' ? (
        <CoupledOscillationsLab
          activeSimId={activeSimId}
          onChangeSimId={onChangeSimId}
          onNavigateTopicTitle={handleNavigateTopicTitle}
        />
      ) : activeChapterId === 'damped-forced-oscillations' ? (
        <DampedForcedLab
          activeSimId={activeSimId}
          onChangeSimId={onChangeSimId}
          onNavigateTopicTitle={handleNavigateTopicTitle}
        />
      ) : activeChapterId === 'oscillations' ? (
        <ShmLab
          activeSimId={activeSimId}
          onChangeSimId={onChangeSimId}
          onNavigateTopicTitle={handleNavigateTopicTitle}
        />
      ) : activeChapterId === 'orbital-mechanics' ? (
        <OrbitalMechanicsLab
          activeSimId={activeSimId}
          onChangeSimId={onChangeSimId}
          onNavigateTopicTitle={handleNavigateTopicTitle}
        />
      ) : activeChapterId === 'central-force-motion' ? (
        <CentralForceLab
          activeSimId={activeSimId}
          onChangeSimId={onChangeSimId}
          onNavigateTopicTitle={handleNavigateTopicTitle}
        />
      ) : activeChapterId === 'gravitation' ? (
        <GravitationLab
          activeSimId={activeSimId}
          onChangeSimId={onChangeSimId}
          onNavigateTopicTitle={handleNavigateTopicTitle}
        />
      ) : activeChapterId === 'elasticity' ? (
        <ElasticityLab
          activeSimId={activeSimId}
          onChangeSimId={onChangeSimId}
          onNavigateTopicTitle={handleNavigateTopicTitle}
        />
      ) : activeChapterId === 'statics' ? (
        <StaticsLab
          activeSimId={activeSimId}
          onChangeSimId={onChangeSimId}
          onNavigateTopicTitle={handleNavigateTopicTitle}
        />
      ) : activeChapterId === 'rigid-body-dynamics' ? (
        <RigidBodyLab
          activeSimId={activeSimId}
          onChangeSimId={onChangeSimId}
          onNavigateTopicTitle={handleNavigateTopicTitle}
        />
      ) : activeChapterId === 'moment-of-inertia' ? (
        <MomentOfInertiaLab
          activeSimId={activeSimId}
          onChangeSimId={onChangeSimId}
          onNavigateTopicTitle={handleNavigateTopicTitle}
        />
      ) : activeChapterId === 'torque-angular-momentum' ? (
        <TorqueAngularLab
          activeSimId={activeSimId}
          onChangeSimId={onChangeSimId}
          onNavigateTopicTitle={handleNavigateTopicTitle}
        />
      ) : activeChapterId === 'rotational-motion' ? (
        <RotationalLab
          activeSimId={activeSimId}
          onChangeSimId={onChangeSimId}
          onNavigateTopicTitle={handleNavigateTopicTitle}
        />
      ) : activeChapterId === 'momentum' ? (
        <MomentumLab
          activeSimId={activeSimId}
          onChangeSimId={onChangeSimId}
          onNavigateTopicTitle={handleNavigateTopicTitle}
        />
      ) : activeChapterId === 'work-energy' ? (
        <WorkEnergyLab
          activeSimId={activeSimId}
          onChangeSimId={onChangeSimId}
          onNavigateTopicTitle={handleNavigateTopicTitle}
        />
      ) : activeChapterId === 'common-forces' ? (
        <CommonForcesLab
          activeSimId={activeSimId}
          onChangeSimId={onChangeSimId}
          onNavigateTopicTitle={handleNavigateTopicTitle}
        />
      ) : activeChapterId === 'dynamics' ? (
        <NewtonsLawsLab
          activeSimId={activeSimId}
          onChangeSimId={onChangeSimId}
          onNavigateTopicTitle={handleNavigateTopicTitle}
        />
      ) : activeChapterId === 'circular-motion' ? (
        <CircularMotionLab
          activeSimId={activeSimId}
          onChangeSimId={onChangeSimId}
          onNavigateTopicTitle={handleNavigateTopicTitle}
        />
      ) : activeChapterId === 'kinematics-2d' ? (
        <Kinematics2DLab
          activeSimId={activeSimId}
          onChangeSimId={onChangeSimId}
          onNavigateTopicTitle={handleNavigateTopicTitle}
        />
      ) : activeChapterId === 'kinematics' ? (
        <KinematicsLab
          activeSimId={activeSimId}
          onChangeSimId={onChangeSimId}
          onNavigateTopicTitle={handleNavigateTopicTitle}
        />
      ) : (
        <VectorLab
          activeSimId={activeSimId}
          onChangeSimId={onChangeSimId}
          onNavigateTopicTitle={handleNavigateTopicTitle}
        />
      )}
    </div>
  );
}
