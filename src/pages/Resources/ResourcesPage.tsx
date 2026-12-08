import { ArrowRight, BookOpen } from 'lucide-react';
import { CHAPTERS, LEARNING_RESOURCES, SUBJECTS } from '../../content/registry';
import type { AppRoute, SimulationId } from '../../types/physics';

interface ResourcesPageProps {
  onNavigate: (
    route: AppRoute,
    params?: { subjectId?: string; chapterId?: string; topicId?: string; simId?: SimulationId },
  ) => void;
}

export function ResourcesPage({ onNavigate }: ResourcesPageProps) {
  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      <div className="space-y-2">
        <div className="text-xs font-semibold text-blue-600">Textbooks, Suites & Companion Banks</div>
        <h1 className="text-2xl sm:text-3xl font-bold text-slate-900">Learning Resources</h1>
        <p className="text-sm sm:text-base text-slate-600 max-w-2xl">
          PhysicsKit organizes content into modular books, simulation suites, and exercise companions so new textbooks and chapters can be plugged into any subject.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {LEARNING_RESOURCES.map((res) => {
          const subject = SUBJECTS.find((s) => s.id === res.subjectId);
          const linkedChapters = CHAPTERS.filter((c) => res.chapterIds.includes(c.id));

          return (
            <article
              key={res.id}
              className="bg-white border border-slate-200 rounded-xl p-5 flex flex-col justify-between gap-4"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between text-xs text-slate-500">
                  <span>{subject?.title}</span>
                  <span className="font-medium text-blue-700">{res.type}</span>
                </div>
                <div className="flex items-start gap-2.5">
                  <BookOpen className="w-5 h-5 text-blue-600 shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <h2 className="text-base font-bold text-slate-900">{res.title}</h2>
                    <div className="text-xs text-slate-500 mt-0.5">{res.authorOrSource}</div>
                  </div>
                </div>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">{res.description}</p>

                <div className="pt-2 border-t border-slate-100">
                  <div className="text-xs font-semibold text-slate-700 mb-1.5">Included Chapters</div>
                  <ul className="space-y-1 text-xs text-slate-600">
                    {linkedChapters.map((ch) => (
                      <li key={ch.id} className="flex items-center justify-between">
                        <span>
                          Ch. {ch.number} · {ch.title}
                        </span>
                        <span className="text-slate-400">
                          {ch.status === 'available' ? 'Ready' : 'Soon'}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <button
                type="button"
                onClick={() => {
                  if (res.id === 'em-electric-field-lab-suite') {
                    onNavigate('simulations', { simId: 'em-ef-point-superposition' });
                  } else if (res.id === 'em-coulomb-lab-suite') {
                    onNavigate('simulations', { simId: 'em-coulomb-charge-charging' });
                  } else if (res.id === 'em-math-tools-lab-suite') {
                    onNavigate('simulations', { simId: 'em-math-vector-calculus' });
                  } else if (res.id === 'em-intro-lab-suite') {
                    onNavigate('simulations', { simId: 'em-intro-charge-conservation' });
                  } else if (res.id === 'variational-geometric-lab-suite') {
                    onNavigate('simulations', { simId: 'vgm-action-geodesics' });
                  } else if (res.id === 'oscillating-coupled-lab-suite') {
                    onNavigate('simulations', { simId: 'ocm-mathieu-parametric' });
                  } else if (res.id === 'contact-impact-lab-suite') {
                    onNavigate('simulations', { simId: 'cim-unilateral-friction' });
                  } else if (res.id === 'advanced-rigid-body-lab-suite') {
                    onNavigate('simulations', { simId: 'arg-attitude-kinematics' });
                  } else if (res.id === 'celestial-mechanics-lab-suite') {
                    onNavigate('simulations', { simId: 'cel-nbody-three-body' });
                  } else if (res.id === 'molecular-dynamics-lab-suite') {
                    onNavigate('simulations', { simId: 'md-lennard-jones-forces' });
                  } else if (res.id === 'numerical-methods-lab-suite') {
                    onNavigate('simulations', { simId: 'nm-euler-rk4' });
                  } else if (res.id === 'statistical-mechanics-lab-suite') {
                    onNavigate('simulations', { simId: 'sm-phase-liouville' });
                  } else if (res.id === 'special-relativity-lab-suite') {
                    onNavigate('simulations', { simId: 'sr-lorentz-minkowski' });
                  } else if (res.id === 'continuum-mechanics-lab-suite') {
                    onNavigate('simulations', { simId: 'cm-kinematics-strain' });
                  } else if (res.id === 'nonlinear-dynamics-lab-suite') {
                    onNavigate('simulations', { simId: 'nd-phase-stability' });
                  } else if (res.id === 'perturbation-theory-lab-suite') {
                    onNavigate('simulations', { simId: 'pt-regular-secular' });
                  } else if (res.id === 'hamiltonian-mechanics-lab-suite') {
                    onNavigate('simulations', { simId: 'hm-phase-portrait' });
                  } else if (res.id === 'symmetry-conservation-lab-suite') {
                    onNavigate('simulations', { simId: 'sc-continuous-noether' });
                  } else if (res.id === 'lagrangian-mechanics-lab-suite') {
                    onNavigate('simulations', { simId: 'lm-coords-virtual-work' });
                  } else if (res.id === 'calculus-variations-lab-suite') {
                    onNavigate('simulations', { simId: 'cv-functionals-variation' });
                  } else if (res.id === 'accelerating-frames-lab-suite') {
                    onNavigate('simulations', { simId: 'af-translating-elevator' });
                  } else if (res.id === 'mechanical-waves-lab-suite') {
                    onNavigate('simulations', { simId: 'mw-traveling-string' });
                  } else if (res.id === 'coupled-oscillations-lab-suite') {
                    onNavigate('simulations', { simId: 'co-two-spring-modes' });
                  } else if (res.id === 'damped-forced-lab-suite') {
                    onNavigate('simulations', { simId: 'df-damped-regimes' });
                  } else if (res.id === 'shm-lab-suite') {
                    onNavigate('simulations', { simId: 'shm-kinematics-energy' });
                  } else if (res.id === 'orbital-mechanics-lab-suite') {
                    onNavigate('simulations', { simId: 'orb-two-body-kepler' });
                  } else if (res.id === 'central-force-lab-suite') {
                    onNavigate('simulations', { simId: 'cf-areal-effective' });
                  } else if (res.id === 'gravitation-lab-suite') {
                    onNavigate('simulations', { simId: 'grav-universal-field' });
                  } else if (res.id === 'elasticity-lab-suite') {
                    onNavigate('simulations', { simId: 'elasticity-stress-poisson' });
                  } else if (res.id === 'statics-lab-suite') {
                    onNavigate('simulations', { simId: 'statics-concurrent-couples' });
                  } else if (res.id === 'rigid-body-lab-suite') {
                    onNavigate('simulations', { simId: 'rb-translation-rolling' });
                  } else if (res.id === 'moment-of-inertia-lab-suite') {
                    onNavigate('simulations', { simId: 'inertia-discrete-continuous' });
                  } else if (res.id === 'torque-angular-lab-suite') {
                    onNavigate('simulations', { simId: 'torque-moment-arm' });
                  } else if (res.id === 'rotational-lab-suite') {
                    onNavigate('simulations', { simId: 'rotational-angular-kinematics' });
                  } else if (res.id === 'momentum-lab-suite') {
                    onNavigate('simulations', { simId: 'momentum-impulse-conservation' });
                  } else if (res.id === 'work-energy-lab-suite') {
                    onNavigate('simulations', { simId: 'energy-work-theorem' });
                  } else if (res.id === 'common-forces-lab-suite') {
                    onNavigate('simulations', { simId: 'forces-gravity-tension' });
                  } else if (res.id === 'newtons-laws-lab-suite') {
                    onNavigate('simulations', { simId: 'newton-force-mass' });
                  } else if (res.id === 'circular-lab-suite') {
                    onNavigate('simulations', { simId: 'circular-polar-vectors' });
                  } else if (res.id === 'kinematics2d-lab-suite') {
                    onNavigate('simulations', { simId: 'kinematics2d-projectile' });
                  } else if (res.id === 'kinematics-lab-suite') {
                    onNavigate('simulations', { simId: 'kinematics-motion' });
                  } else if (res.type === 'Simulation Suite') {
                    onNavigate('simulations', { simId: 'representation' });
                  } else if (res.type === 'Problem Bank') {
                    onNavigate('practice');
                  } else {
                    onNavigate('subject', { subjectId: res.subjectId });
                  }
                }}
                className="inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-lg bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold transition-colors"
              >
                <span>Open Resource</span>
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            </article>
          );
        })}
      </div>
    </div>
  );
}
