import WhatIsPM from './lessons/WhatIsPM';
import ProblemDiscovery from './lessons/ProblemDiscovery';
import OutcomesMetrics from './lessons/OutcomesMetrics';
import RoadmapsPrioritization from './lessons/RoadmapsPrioritization';
import StakeholdersComms from './lessons/StakeholdersComms';

export const fundamentalLessons = [
  {
    id: 1,
    title: 'What Product Managers Do',
    description:
      'Clarify the PM role: discovery, strategy, execution, and learning—without confusing it with project management alone.',
    icon: '🎯',
    iconColor: 'text-indigo-600',
    component: WhatIsPM,
  },
  {
    id: 2,
    title: 'Problem Discovery',
    description: 'Frame real user problems, validate assumptions, and avoid jumping to solutions too early.',
    icon: '🔎',
    iconColor: 'text-sky-600',
    component: ProblemDiscovery,
  },
  {
    id: 3,
    title: 'Outcomes & Metrics',
    description: 'Connect work to measurable outcomes with a small, decision-ready metric set.',
    icon: '📊',
    iconColor: 'text-violet-600',
    component: OutcomesMetrics,
  },
  {
    id: 4,
    title: 'Roadmaps & Prioritization',
    description: 'Communicate direction, compare bets, and sequence for learning.',
    icon: '🗺️',
    iconColor: 'text-emerald-600',
    component: RoadmapsPrioritization,
  },
  {
    id: 5,
    title: 'Stakeholders & Communication',
    description: 'Align cross-functional partners with clear narratives and decision-focused forums.',
    icon: '🤝',
    iconColor: 'text-amber-600',
    component: StakeholdersComms,
  },
];

export const FUNDAMENTAL_PM_PATH = '/fundamental-pm';
