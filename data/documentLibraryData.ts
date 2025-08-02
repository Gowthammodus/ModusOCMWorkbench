import { DocLibDepartment } from '../types';
import { RoutePath } from '../constants';
import { 
    UsersIcon, 
    DocumentIcon, 
    AcademicCapIcon,
    GearsIcon,
    WrenchIcon,
    BriefcaseIcon,
    ChartIcon,
    ShieldCheckIcon,
    TruckIcon,
    CurrencyDollarIcon,
} from '../components/Icons';

export const documentLibraryData: DocLibDepartment[] = [
  {
    id: 'design-development',
    name: 'Design development',
    icon: WrenchIcon,
    path: RoutePath.PROGRAMME_DESIGN_DEVELOPMENT,
    colorClass: 'bg-slate-800 hover:bg-slate-700/80',
    categories: [
      { id: 'communications', name: 'Communications', icon: UsersIcon, files: [] },
      { id: 'training', name: 'Training', icon: AcademicCapIcon, files: [] },
      { id: 'other', name: 'Other', icon: GearsIcon, files: [] },
    ],
  },
  {
    id: 'finance',
    name: 'Finance',
    icon: CurrencyDollarIcon,
    path: RoutePath.PROGRAMME_FINANCE,
    colorClass: 'bg-slate-800 hover:bg-slate-700/80',
    categories: [
      { id: 'communications', name: 'Communications', icon: UsersIcon, files: [
        { id: 'fin-com-1', name: 'Q3 Financial Overview.pdf', type: 'pdf', size: '1.2MB', lastModified: 'Jul 28, 2024' },
        { id: 'fin-com-2', name: 'Cost Cap Update Memo.docx', type: 'word', size: '88KB', lastModified: 'Jul 15, 2024' },
      ] },
      { id: 'training', name: 'Training', icon: AcademicCapIcon, files: [] },
      { id: 'other', name: 'Other', icon: GearsIcon, files: [] },
    ],
  },
  {
    id: 'human-resources',
    name: 'Human Resources',
    icon: UsersIcon,
    path: RoutePath.PROGRAMME_HUMAN_RESOURCES,
    colorClass: 'bg-slate-800 hover:bg-slate-700/80',
    categories: [
      { id: 'communications', name: 'Communications', icon: UsersIcon, files: [] },
      { id: 'training', name: 'Training', icon: AcademicCapIcon, files: [] },
      { id: 'other', name: 'Other', icon: GearsIcon, files: [] },
    ],
  },
  {
    id: 'manufacturing',
    name: 'Manufacturing',
    icon: WrenchIcon,
    path: RoutePath.PROGRAMME_MANUFACTURING,
    colorClass: 'bg-slate-800 hover:bg-slate-700/80',
    categories: [
      {
        id: 'communications',
        name: 'Communications',
        icon: UsersIcon,
        files: [
          { id: 'man-com-1', name: 'Shift Handover Protocol.pdf', type: 'pdf', size: '256KB', lastModified: 'Aug 01, 2024' },
          { id: 'man-com-2', name: 'Safety Bulletin Q3.pdf', type: 'pdf', size: '412KB', lastModified: 'Jul 22, 2024' },
          { id: 'man-com-3', name: 'New CNC Machine Guide.docx', type: 'word', size: '1.8MB', lastModified: 'Jun 30, 2024' },
        ],
      },
      {
        id: 'training',
        name: 'Training',
        icon: AcademicCapIcon,
        files: [
          { id: 'man-trn-1', name: 'CNC Operation Manual.pdf', type: 'pdf', size: '5.2MB', lastModified: 'Jan 10, 2024' },
          { id: 'man-trn-2', name: 'Quality Control Standards.docx', type: 'word', size: '970KB', lastModified: 'Mar 15, 2024' },
          { id: 'man-trn-3', name: 'Safety Induction Deck.powerpoint', type: 'powerpoint', size: '8.5MB', lastModified: 'Feb 20, 2024' },
          { id: 'man-trn-4', name: 'Archived Training', type: 'folder', size: '1.2GB', lastModified: 'Dec 1, 2023' },
        ],
      },
      { id: 'other', name: 'Other', icon: GearsIcon, files: [] },
    ],
  },
  {
    id: 'testing',
    name: 'Testing',
    icon: ChartIcon,
    path: RoutePath.PROGRAMME_TESTING,
    colorClass: 'bg-slate-800 hover:bg-slate-700/80',
    categories: [
      { id: 'communications', name: 'Communications', icon: UsersIcon, files: [] },
      { id: 'training', name: 'Training', icon: AcademicCapIcon, files: [] },
      { id: 'other', name: 'Other', icon: GearsIcon, files: [] },
    ],
  },
  {
    id: 'team-operations',
    name: 'Team Operations',
    icon: TruckIcon,
    path: RoutePath.PROGRAMME_TEAM_OPERATIONS,
    colorClass: 'bg-slate-800 hover:bg-slate-700/80',
    categories: [
      { id: 'communications', name: 'Communications', icon: UsersIcon, files: [] },
      { id: 'training', name: 'Training', icon: AcademicCapIcon, files: [] },
      { id: 'other', name: 'Other', icon: GearsIcon, files: [] },
    ],
  },
  {
    id: 'media-and-marketing',
    name: 'Media and Marketing',
    icon: BriefcaseIcon,
    path: RoutePath.PROGRAMME_MEDIA_MARKETING,
    colorClass: 'bg-slate-800 hover:bg-slate-700/80',
    categories: [
      { id: 'communications', name: 'Communications', icon: UsersIcon, files: [] },
      { id: 'training', name: 'Training', icon: AcademicCapIcon, files: [] },
      { id: 'other', name: 'Other', icon: GearsIcon, files: [] },
    ],
  },
  {
    id: 'safety',
    name: 'Safety',
    icon: ShieldCheckIcon,
    path: RoutePath.PROGRAMME_SAFETY,
    colorClass: 'bg-slate-800 hover:bg-slate-700/80',
    categories: [
      { id: 'communications', name: 'Communications', icon: UsersIcon, files: [] },
      { id: 'training', name: 'Training', icon: AcademicCapIcon, files: [] },
      { id: 'other', name: 'Other', icon: GearsIcon, files: [] },
    ],
  },
  {
    id: 'regulatory',
    name: 'Regulatory',
    icon: ShieldCheckIcon,
    path: RoutePath.PROGRAMME_REGULATORY,
    colorClass: 'bg-slate-800 hover:bg-slate-700/80',
    categories: [
      { id: 'communications', name: 'Communications', icon: UsersIcon, files: [] },
      { id: 'training', name: 'Training', icon: AcademicCapIcon, files: [] },
      { id: 'other', name: 'Other', icon: GearsIcon, files: [] },
    ],
  },
  {
    id: 'portfolio-office',
    name: 'Portfolio Office',
    icon: DocumentIcon,
    path: RoutePath.PROGRAMME_PORTFOLIO_OFFICE,
    colorClass: 'bg-slate-800 hover:bg-slate-700/80',
    categories: [
      { id: 'communications', name: 'Communications', icon: UsersIcon, files: [
        { id: 'po-com-1', name: 'Project Governance Model.pdf', type: 'pdf', size: '780KB', lastModified: 'Jul 28, 2024' },
      ] },
      { id: 'training', name: 'Training', icon: AcademicCapIcon, files: [] },
      { id: 'other', name: 'Other', icon: GearsIcon, files: [] },
    ],
  },
];