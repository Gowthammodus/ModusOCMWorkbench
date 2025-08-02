
import React, { useState, useRef, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { RoutePath } from '../constants';
import { ChevronDownIcon, SearchIcon, ChevronRightIcon, ArrowLeftIcon } from '../components/Icons';

interface NavLinkItem {
    id: string;
    title: string;
    path: string;
}

interface NavSubItem {
    title: string;
    path: string; // '#' for flyout trigger
    flyoutItems?: { title: string; path: string; }[];
}

interface NavDropdownItem {
    id:string;
    title: string;
    subItems: NavSubItem[];
}

type NavItem = NavLinkItem | NavDropdownItem;


interface EngagementHubHeaderProps {
    title: string;
    subtitle: string;
    breadcrumbs: { label: string; path?: string; }[];
}


const EngagementHubHeader: React.FC<EngagementHubHeaderProps> = ({ title, subtitle, breadcrumbs }) => {
    const [openDropdown, setOpenDropdown] = useState<string | null>(null);
    const navRef = useRef<HTMLElement>(null);
    const navigate = useNavigate();
    
    const navLinks: NavItem[] = [
        { id: 'home', title: 'Home', path: RoutePath.OCM_CONFIG },
        {
            id: 'portfolio',
            title: 'Portfolio & Programme',
            subItems: [
                { title: 'About the Roadmap to 2026', path: RoutePath.OCM_ENGAGEMENT_ROADMAP },
                { 
                    title: 'The Programmes', 
                    path: '#',
                    flyoutItems: [
                        { title: 'Design development', path: RoutePath.PROGRAMME_DESIGN_DEVELOPMENT },
                        { title: 'Finance', path: RoutePath.PROGRAMME_FINANCE },
                        { title: 'Human Resources', path: RoutePath.PROGRAMME_HUMAN_RESOURCES },
                        { title: 'Manufacturing', path: RoutePath.PROGRAMME_MANUFACTURING },
                        { title: 'Testing', path: RoutePath.PROGRAMME_TESTING },
                        { title: 'Team Operations', path: RoutePath.PROGRAMME_TEAM_OPERATIONS },
                        { title: 'Media and Marketing', path: RoutePath.PROGRAMME_MEDIA_MARKETING },
                        { title: 'Safety', path: RoutePath.PROGRAMME_SAFETY },
                        { title: 'Regulatory', path: RoutePath.PROGRAMME_REGULATORY },
                    ]
                },
                { title: 'Portfolio office', path: RoutePath.PROGRAMME_PORTFOLIO_OFFICE },
                { title: 'Document Library', path: RoutePath.PROGRAMME_DOCUMENT_LIBRARY },
            ]
        },
        {
            id: 'team',
            title: 'Meet the Team',
            subItems: [
                {
                    title: 'The Programmes',
                    path: '#',
                    flyoutItems: [
                        { title: 'Design development', path: '/team/design-development' },
                        { title: 'Finance', path: '/team/finance' },
                        { title: 'Human Resources', path: '/team/human-resources' },
                        { title: 'Manufacturing', path: '/team/manufacturing' },
                        { title: 'Testing', path: '/team/testing' },
                        { title: 'Team Operations', path: '/team/team-operations' },
                        { title: 'Media and Marketing', path: '/team/media-and-marketing' },
                        { title: 'Safety', path: '/team/safety' },
                        { title: 'Regulatory', path: '/team/regulatory' },
                    ]
                },
                { title: 'The Portfolio Office', path: '/team/portfolio-office' },
            ]
        },
        {
            id: 'news',
            title: 'News & Insights',
            subItems: [
                { title: 'Articles', path: RoutePath.NEWS_ARTICLES },
                { title: 'Newsletters', path: RoutePath.NEWS_NEWSLETTERS },
                { title: 'Roadmap Bulletins', path: '#' },
            ]
        },
    ];

    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (navRef.current && !navRef.current.contains(event.target as Node)) {
                setOpenDropdown(null);
            }
        };

        document.addEventListener('mousedown', handleClickOutside);
        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
        };
    }, []);

    return (
        <>
            <div className="container mx-auto px-4 sm:px-6 lg:px-8 pt-8">
                 {/* Breadcrumbs and Back Button */}
                {breadcrumbs.length > 1 && (
                    <div className="flex items-center justify-between mb-8">
                        <nav aria-label="Breadcrumb">
                            <ol className="flex items-center space-x-2 text-sm text-slate-400">
                                {breadcrumbs.map((crumb, index) => (
                                    <li key={index} className="flex items-center">
                                        {crumb.path ? (
                                            <Link to={crumb.path} className="hover:text-[#91CB7E]">{crumb.label}</Link>
                                        ) : (
                                            <span className="font-semibold text-[#F2F1E6]">{crumb.label}</span>
                                        )}
                                        {index < breadcrumbs.length - 1 && (
                                            <ChevronRightIcon className="w-4 h-4 mx-2 text-slate-500" />
                                        )}
                                    </li>
                                ))}
                            </ol>
                        </nav>
                        <button onClick={() => navigate(-1)} className="flex items-center text-sm text-[#91CB7E] hover:text-opacity-80 transition-colors bg-[#005859]/50 py-1.5 px-3 rounded-md">
                            <ArrowLeftIcon className="w-4 h-4 mr-2" />
                            Back
                        </button>
                    </div>
                )}

                {/* Hero Section */}
                <div className="relative rounded-lg overflow-hidden mb-12 shadow-2xl h-64 md:h-80 bg-cover bg-center" style={{backgroundImage: "url('https://etimg.etb2bimg.com/photo/116633435.cms')"}}>
                    <div className="absolute inset-0 bg-gradient-to-t from-[#192C55]/90 via-[#192C55]/50 to-transparent"></div>
                    <div className="relative h-full flex flex-col justify-end p-6 md:p-10">
                        <h1 className="text-3xl md:text-5xl font-bold tracking-tight text-white text-shadow-lg">{title}</h1>
                        <p className="mt-2 text-lg text-[#E0E9CE] max-w-3xl text-shadow">{subtitle}</p>
                    </div>
                </div>

                {/* Secondary Navigation and Search */}
                 <div className="relative z-10 bg-[#005859]/50 backdrop-blur-sm rounded-lg shadow-lg mb-12 p-4 flex items-center justify-between flex-wrap gap-4">
                    <nav ref={navRef} className="flex items-center gap-1 sm:gap-2">
                        {navLinks.map((link) => {
                            if ('subItems' in link) {
                                return (
                                    <div key={link.id} className="relative">
                                        <button
                                            onClick={() => setOpenDropdown(openDropdown === link.id ? null : link.id)}
                                            className="flex items-center gap-1 text-sm font-medium text-[#E0E9CE] hover:text-[#91CB7E] transition-colors p-2 rounded-md focus:outline-none focus:ring-2 focus:ring-[#91CB7E]/50"
                                        >
                                            <span>{link.title}</span>
                                            <ChevronDownIcon className={`w-4 h-4 transition-transform duration-200 ${openDropdown === link.id ? 'rotate-180' : ''}`} />
                                        </button>
                                        {openDropdown === link.id && (
                                            <div className="absolute top-full left-0 mt-2 w-64 bg-[#192C55] border border-[#91CB7E]/20 rounded-lg shadow-xl py-2 z-20 animate-fade-in-fast">
                                                {link.subItems.map((subItem) => (
                                                    subItem.flyoutItems ? (
                                                        <div key={subItem.title} className="relative group/flyout">
                                                            <div className="flex items-center justify-between w-full px-4 py-2 text-sm text-[#E0E9CE] hover:bg-[#005859] hover:text-[#91CB7E] transition-colors cursor-default">
                                                                <span>{subItem.title}</span>
                                                                <ChevronRightIcon className="w-4 h-4" />
                                                            </div>
                                                            {/* Flyout panel */}
                                                            <div className="absolute top-0 left-full -mt-1 ml-1 w-64 bg-[#192C55] border border-[#91CB7E]/20 rounded-lg shadow-xl py-2 invisible group-hover/flyout:visible animate-fade-in-fast">
                                                                {subItem.flyoutItems.map(flyoutItem => (
                                                                    <Link
                                                                        key={flyoutItem.title}
                                                                        to={flyoutItem.path}
                                                                        className="block w-full text-left px-4 py-2 text-sm text-[#E0E9CE] hover:bg-[#005859] hover:text-[#91CB7E] transition-colors"
                                                                        onClick={() => setOpenDropdown(null)}
                                                                    >
                                                                        {flyoutItem.title}
                                                                    </Link>
                                                                ))}
                                                            </div>
                                                        </div>
                                                    ) : (
                                                        <Link
                                                            key={subItem.title}
                                                            to={subItem.path}
                                                            className="block w-full text-left px-4 py-2 text-sm text-[#E0E9CE] hover:bg-[#005859] hover:text-[#91CB7E] transition-colors"
                                                            onClick={() => setOpenDropdown(null)}
                                                        >
                                                            {subItem.title}
                                                        </Link>
                                                    )
                                                ))}
                                            </div>
                                        )}
                                    </div>
                                )
                            }
                            return (
                                <Link
                                    key={link.id}
                                    to={link.path}
                                    className="text-sm font-medium text-[#E0E9CE] hover:text-[#91CB7E] transition-colors p-2 rounded-md"
                                >
                                    {link.title}
                                </Link>
                            )
                        })}
                    </nav>
                    <div className="relative">
                        <input
                            type="text"
                            placeholder="Search in Hub..."
                            className="bg-[#192C55]/80 border border-slate-600 rounded-full py-2 pl-10 pr-4 text-sm w-full sm:w-64 text-[#F2F1E6] focus:outline-none focus:ring-2 focus:ring-[#91CB7E]"
                        />
                        <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
                            <SearchIcon className="w-5 h-5 text-slate-400" />
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
}

export default EngagementHubHeader;