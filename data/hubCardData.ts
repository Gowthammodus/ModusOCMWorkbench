import { HubCard } from '../types';
import { 
    FolderIcon, 
    ChartIcon, 
    CogIcon, 
    UsersIcon,
    ChecklistIcon,
    ClipboardListIcon
} from '../components/Icons';
import { RoutePath, OCM_REPORTS } from '../constants';

export const HUB_CARDS: HubCard[] = [
  {
    id: 'workbench',
    title: 'Change Project Workbench',
    description: 'Access detailed plans, tasks, and progress for the change project.',
    icon: ChecklistIcon,
    type: 'modal',
    target: 'Home'
  },
  {
    id: 'assets',
    title: 'Change Project Assets',
    description: 'Central repository for all project-related assets and documentation.',
    icon: FolderIcon,
    type: 'modal',
    target: 'Change Assets'
  },
  {
    id: 'raid',
    title: 'Raid Log Report',
    description: "Review the project's Risks, Assumptions, Issues, and Dependencies.",
    icon: ClipboardListIcon,
    type: 'report',
    target: 'https://app.powerbi.com/view?r=eyJrIjoiMzI1YTU2MjItYzIxOC00ODk1LWE3M2ItMjk3YmUyOGJjNTM3IiwidCI6IjFiZTNhNTYzLTcyMDctNDg3YS1hMWJmLTRjNjllM2U0OTMwZSJ9'
  },
  {
    id: 'readiness',
    title: 'Change Readiness Survey',
    description: "Measure the organization's readiness for the upcoming change.",
    icon: ClipboardListIcon,
    type: 'report',
    target: OCM_REPORTS[0].url
  },
  {
    id: 'adoption',
    title: 'Change Adoption Survey',
    description: 'Track the adoption rate and user satisfaction post-implementation.',
    icon: ChartIcon,
    type: 'report',
    target: OCM_REPORTS[2].url
  },
  {
    id: 'impact-op',
    title: 'Change Impact Analysis - Operational',
    description: 'Analyze the impact of change on operational value chains.',
    icon: CogIcon,
    type: 'report',
    target: OCM_REPORTS[3].url
  },
  {
    id: 'impact-hr',
    title: 'Change Impact Analysis - HR',
    description: 'Analyze the impact of change on HR value chains and roles.',
    icon: UsersIcon,
    type: 'report',
    target: OCM_REPORTS[4].url
  },
  {
    id: 'stakeholder',
    title: 'Stakeholder Impact Analysis',
    description: 'Assess the impact of the change on various stakeholder groups.',
    icon: UsersIcon,
    type: 'report',
    target: 'https://app.powerbi.com/view?r=eyJrIjoiODJkNzExZDQtNzExOC00ODg4LTg1NjMtOTljMmNiNWY2NjNlIiwidCI6IjFiZTNhNTYzLTcyMDctNDg3YS1hMWJmLTRjNjllM2U0OTMwZSJ9'
  },
  {
    id: 'engagement',
    title: 'Engagement Hub',
    description: 'Tools for communication, feedback, and stakeholder engagement.',
    icon: UsersIcon,
    type: 'link',
    target: RoutePath.OCM_CONFIG
  }
];
