import React from 'react';
import { NavLink } from 'react-router-dom';
import { APP_TITLE, RoutePath } from '../constants';
import { 
  HomeIcon, 
  BriefcaseIcon, 
  DocumentDuplicateIcon, 
  ChartIcon, 
  CogIcon, 
  UsersIcon, 
  XIcon, 
  F1CarIcon,
  WrenchIcon
} from './Icons';

const sidebarLinks = [
  { path: RoutePath.HOME, label: 'Home', icon: HomeIcon },
  { path: RoutePath.OCM_PORTFOLIO_PROJECT_WORKBENCH, label: 'Project Workbenches', icon: BriefcaseIcon },
  { path: RoutePath.OCM_PROJECT_ASSETS, label: 'Project Assets', icon: DocumentDuplicateIcon },
  { path: RoutePath.OCM_CONFIG, label: 'Engagement Hub', icon: UsersIcon },
  { path: RoutePath.OCM_ENGAGEMENT, label: 'Workbench Setup', icon: WrenchIcon },
  { path: RoutePath.OCM_REPORTING, label: 'OCM Reports', icon: ChartIcon },
  { path: RoutePath.OCM_ADMIN, label: 'Admin Backend', icon: CogIcon },
  { path: RoutePath.SETTINGS, label: 'Settings', icon: CogIcon },
];

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

const Sidebar: React.FC<SidebarProps> = ({ isOpen, onClose }) => {
  const activeLinkClass = "bg-[#91CB7E]/10 text-[#91CB7E] border-l-4 border-[#91CB7E]";
  const baseLinkClass = "flex items-center px-4 py-3 rounded-r-md text-sm font-medium transition-colors duration-200 w-full";
  const inactiveLinkClass = "text-[#E0E9CE] hover:bg-[#91CB7E]/10 hover:text-white border-l-4 border-transparent";

  return (
    <>
      <div 
        className={`fixed inset-0 bg-black/60 z-40 transition-opacity duration-300 ease-in-out ${isOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}
        onClick={onClose}
        aria-hidden="true"
        role="presentation"
      ></div>

      <aside 
        className={`fixed top-0 left-0 h-full w-72 bg-[#003a3d]/90 backdrop-blur-lg shadow-2xl z-50 transform transition-transform duration-300 ease-in-out flex flex-col ${isOpen ? 'translate-x-0' : '-translate-x-full'}`}
        aria-label="Main navigation"
      >
        <div className="flex justify-between items-center p-4 border-b border-[#91CB7E]/20 flex-shrink-0">
           <div className="flex items-center space-x-3 group">
            <F1CarIcon className="w-7 h-7 text-[#91CB7E]"/>
            <h2 className="text-xl font-bold text-[#F2F1E6]">{APP_TITLE}</h2>
          </div>
          <button onClick={onClose} className="p-2 rounded-md text-slate-400 hover:bg-[#005859]/50 hover:text-white transition-colors" aria-label="Close menu">
            <XIcon className="w-6 h-6" />
          </button>
        </div>
        
        <nav className="flex-grow p-4 overflow-y-auto">
          <ul>
            {sidebarLinks.map(({ path, label, icon: Icon }) => (
              <li key={path} className="mb-2">
                <NavLink
                  to={path}
                  onClick={onClose}
                  className={({ isActive }) => 
                    `${baseLinkClass} ${isActive ? activeLinkClass : inactiveLinkClass}`
                  }
                >
                  <Icon className="w-5 h-5 mr-4 flex-shrink-0" />
                  <span>{label}</span>
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>
      </aside>
    </>
  );
};

export default Sidebar;