import React from 'react';
import EngagementHubHeader from '../components/EngagementHubHeader';
import { RoutePath } from '../constants';
import { 
    UsersIcon, 
    GlobeIcon,
    DocumentIcon,
    EnvelopeIcon,
    AtSymbolIcon,
    CalendarIcon,
    ArrowDownTrayIcon
} from '../components/Icons';

const sidebarLinks = [
    { title: 'Meet the Portfolio Office Team', icon: UsersIcon, color: 'bg-[#91CB7E] hover:bg-opacity-80', textColor: 'text-[#003a3d]' },
    { title: 'Portfolio Office News', icon: GlobeIcon, color: 'bg-[#91CB7E] hover:bg-opacity-80', textColor: 'text-[#003a3d]' },
];

const documentLibrary = {
    title: 'Document Library',
    icon: DocumentIcon,
    color: 'text-white',
    headerColor: 'bg-[#005859]',
    categories: [
        { title: 'Communication', files: 0 },
        { title: 'Training', files: 0 },
        { title: 'Other', files: 0 },
    ]
};

const newsfeed = {
    title: "Portfolio Office Newsfeed",
    icon: GlobeIcon,
    color: 'text-white',
    headerColor: 'bg-[#005859]'
};

const bottomSidebarLink = {
    title: 'Email Portfolio Office',
    icon: EnvelopeIcon,
    color: 'bg-[#91CB7E] hover:bg-opacity-80',
    textColor: 'text-[#003a3d]'
};

const mainContent = {
    title: "Crew Voice Feedback Loop: Empowering our Teams through Continuous Communication and Improvement",
    sections: [
        {
            body: "The Crew Voice Feedback Loop has been established to support our Formula 1 teams in navigating the complexities of race operations by creating a structured, transparent, and responsive communication channel. This programme aims to amplify the voices of every crew member, ensuring their insights, concerns, and ideas are captured and addressed promptly to enhance overall performance and morale."
        },
        {
            heading: "Five Pillars",
            body: "Discover more about our people engagement strategy and Roadmap to 2026."
        },
        {
            heading: "Key Objectives of the Programme",
            body: "Our programme focuses on fostering a culture of open dialogue and continuous improvement by:",
            list: [
                "<strong>Collecting real-time feedback</strong> from pit crew, engineers, and support staff during all phases of race preparation and execution",
                "<strong>Providing a clear and accessible platform</strong> for crew members to raise operational issues, suggest improvements, and highlight safety concerns"
            ]
        }
    ]
};

const actionCards = [
    { title: 'Portfolio Office DebWeb', icon: AtSymbolIcon, color: 'bg-[#91CB7E] hover:bg-opacity-80' },
    { title: "What's On?", icon: CalendarIcon, color: 'bg-[#91CB7E] hover:bg-opacity-80' }
];

const PortfolioOfficePage: React.FC = () => {
    const breadcrumbs = [
        { label: 'Engagement Hub', path: RoutePath.OCM_CONFIG },
        { label: 'Portfolio & Programmes' },
        { label: 'Portfolio Office' }
    ];

    return (
        <div className="animate-fade-in">
            <EngagementHubHeader
                title="Portfolio Office"
                subtitle="Centralizing project governance, strategy, and communication to drive performance evolution."
                breadcrumbs={breadcrumbs}
            />
            <div className="container mx-auto px-4 sm:px-6 lg:px-8 pb-8">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                    {/* Left Sidebar */}
                    <aside className="lg:col-span-4 space-y-8">
                        {sidebarLinks.map(link => (
                            <a href="#" key={link.title} className={`${link.color} p-4 rounded-lg shadow-lg flex items-center transition-all duration-300 hover:shadow-lg transform hover:-translate-y-1`}>
                                <link.icon className={`w-10 h-10 mr-4 ${link.textColor}`} />
                                <h3 className={`text-lg font-bold ${link.textColor}`}>{link.title}</h3>
                            </a>
                        ))}
                        
                        <div className="bg-slate-800/70 rounded-lg shadow-lg overflow-hidden border border-slate-700">
                            <div className={`${documentLibrary.headerColor} p-4 flex items-center`}>
                                <documentLibrary.icon className={`w-7 h-7 mr-3 ${documentLibrary.color}`} />
                                <h2 className={`text-xl font-bold ${documentLibrary.color}`}>{documentLibrary.title}</h2>
                            </div>
                            <div className="p-6">
                                <div className="flex justify-around text-center">
                                    {documentLibrary.categories.map(cat => (
                                        <div key={cat.title}>
                                            <h4 className="font-semibold text-slate-300 mb-2">{cat.title}</h4>
                                            <div className="flex flex-col items-center text-slate-500">
                                                <ArrowDownTrayIcon className="w-8 h-8 mb-1"/>
                                                <span className="text-sm">{cat.files > 0 ? `${cat.files} File(s)` : 'No File'}</span>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>

                        <div className="bg-slate-800/70 rounded-lg shadow-lg overflow-hidden border border-slate-700">
                           <div className={`${newsfeed.headerColor} p-4 flex items-center`}>
                                <newsfeed.icon className={`w-7 h-7 mr-3 ${newsfeed.color}`} />
                                <h2 className={`text-xl font-bold ${newsfeed.color}`}>{newsfeed.title}</h2>
                            </div>
                            <div className="p-6 h-24 flex items-center justify-center">
                                <p className="text-slate-400">Coming Soon</p>
                            </div>
                        </div>
                        
                        <a href="#" className={`${bottomSidebarLink.color} p-4 rounded-lg shadow-lg flex items-center transition-all duration-300 hover:shadow-lg transform hover:-translate-y-1`}>
                            <bottomSidebarLink.icon className={`w-10 h-10 mr-4 ${bottomSidebarLink.textColor}`} />
                            <h3 className={`text-lg font-bold ${bottomSidebarLink.textColor}`}>{bottomSidebarLink.title}</h3>
                        </a>

                    </aside>

                    {/* Main Content */}
                    <main className="lg:col-span-8">
                        <div className="bg-slate-800/70 p-8 rounded-lg shadow-lg space-y-6">
                            <div className="border-b border-slate-700 pb-6">
                                <ul className="list-disc list-inside text-[#F2F1E6]">
                                    <li className="text-xl font-bold mb-4 marker:text-[#91CB7E]">{mainContent.title}</li>
                                </ul>
                                {mainContent.sections.filter(s => !s.heading).map((section, index) => (
                                     <p key={index} className="text-[#E0E9CE] leading-relaxed">{section.body}</p>
                                ))}
                            </div>
                            
                            {mainContent.sections.filter(s => s.heading).map(section => (
                                <div key={section.heading} className="border-b border-slate-700 pb-6 last:border-b-0 last:pb-0">
                                    <h3 className="text-2xl font-semibold text-[#F2F1E6] mb-2">{section.heading}</h3>
                                    <p className="text-[#E0E9CE] leading-relaxed">{section.body}</p>
                                    {section.list && (
                                        <ul className="space-y-3 mt-4 text-[#E0E9CE]">
                                            {section.list.map((item, index) => 
                                                <li key={index} className="pl-2 list-disc list-inside marker:text-[#91CB7E]" dangerouslySetInnerHTML={{ __html: item }} />
                                            )}
                                        </ul>
                                    )}
                                </div>
                            ))}
                            
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-6 border-t border-slate-700 mt-4">
                                {actionCards.map(card => (
                                    <a href="#" key={card.title} className={`${card.color} p-4 rounded-lg shadow-lg flex items-center justify-center text-[#003a3d] font-bold transition-transform transform hover:scale-105`}>
                                        <card.icon className="w-6 h-6 mr-3" />
                                        <span>{card.title}</span>
                                    </a>
                                ))}
                            </div>
                        </div>
                    </main>
                </div>
            </div>
        </div>
    );
};

export default PortfolioOfficePage;