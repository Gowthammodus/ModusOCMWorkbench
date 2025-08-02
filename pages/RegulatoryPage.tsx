import React from 'react';
import EngagementHubHeader from '../components/EngagementHubHeader';
import { RoutePath } from '../constants';
import { 
    UsersIcon, 
    NewspaperIcon, 
    DocumentIcon, 
    GlobeIcon, 
    EnvelopeIcon,
    FolderIcon,
    ArrowDownTrayIcon
} from '../components/Icons';

const sidebarLinks = [
    { title: 'Meet the Regulatory Team', icon: UsersIcon, color: 'text-[#91CB7E]' },
    { title: 'FIA Updates', icon: NewspaperIcon, color: 'text-[#91CB7E]' },
];

const documentLibrary = {
    title: 'Document Library',
    icon: DocumentIcon,
    color: 'text-[#d8a95f]',
    categories: [
        { title: 'Sporting', files: 0 },
        { title: 'Technical', files: 0 },
        { title: 'Financial', files: 0 },
    ]
};

const newsfeed = {
    title: "FIA issues new Technical Directive on flexible bodywork",
    content: "A new TD has been issued to all teams ahead of the next Grand Prix to clarify the regulations regarding aerodynamic surface flexibility...",
    image: "https://cdn-5.motorsport.com/images/amp/YMdwVMV2/s6/carlos-sainz-williams.jpg",
};

const bottomSidebarLink = {
    title: 'Email Regulatory',
    icon: EnvelopeIcon,
    color: 'text-[#d8a95f]'
};

const mainContent = {
    title: "Operating Within the Rules of Engagement",
    sections: [
        {
            heading: "Navigating the Formula 1 Rulebook",
            subheading: "Ensuring 100% compliance while pushing the boundaries of innovation.",
            body: "Formula 1 is governed by one of the most complex sets of regulations in global sport. The Regulatory department at Williams Racing is tasked with the critical responsibility of interpreting and ensuring absolute compliance with the FIA's Technical, Sporting, and Financial Regulations. Our team acts as the crucial interface between our engineering departments and the governing body. We meticulously review every new design, procedure, and strategy to ensure it operates within the legal framework of the sport, protecting the team from penalties and disqualification."
        },
        {
            heading: "Our Core Regulatory Functions",
            body: "Our role is both proactive and reactive, ensuring we are always ahead of the curve on regulatory matters. We are deeply embedded in the car design and race operations processes to provide real-time guidance. Our key functions include:",
            list: [
                "Providing expert interpretation of the regulations to the design and engineering teams.",
                "Managing the car's scrutineering process with the FIA at every Grand Prix.",
                "Liaising with the FIA on all regulatory queries, clarifications, and potential issues.",
                "Analyzing new Technical Directives and their impact on car performance and design philosophy."
            ]
        }
    ]
};

const actionCards = [
    { title: 'Technical Regulations', icon: FolderIcon, color: 'bg-[#91CB7E] hover:bg-opacity-80' },
    { title: 'Sporting Code Access', icon: DocumentIcon, color: 'bg-[#91CB7E] hover:bg-opacity-80' }
];

const RegulatoryPage: React.FC = () => {
    const breadcrumbs = [
        { label: 'Engagement Hub', path: RoutePath.OCM_CONFIG },
        { label: 'Portfolio & Programmes' },
        { label: 'The Programmes' },
        { label: 'Regulatory' }
    ];

    return (
        <div className="animate-fade-in">
            <EngagementHubHeader
                title="Regulatory"
                subtitle="Ensuring full compliance with FIA sporting and technical regulations."
                breadcrumbs={breadcrumbs}
            />
            <div className="container mx-auto px-4 sm:px-6 lg:px-8 pb-8">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                    {/* Left Sidebar */}
                    <aside className="lg:col-span-4 space-y-8">
                        {sidebarLinks.map(link => (
                            <a href="#" key={link.title} className="bg-[#005859]/70 p-4 rounded-lg shadow-lg flex items-center transition-all duration-300 hover:shadow-[#91CB7E]/20 hover:ring-1 hover:ring-[#91CB7E] transform hover:-translate-y-1">
                                <link.icon className={`w-8 h-8 mr-4 ${link.color}`} />
                                <h3 className="text-lg font-bold text-[#F2F1E6]">{link.title}</h3>
                            </a>
                        ))}
                        
                        <div className="bg-[#005859]/70 p-6 rounded-lg shadow-lg">
                            <div className="flex items-center mb-4">
                                <documentLibrary.icon className={`w-7 h-7 mr-3 ${documentLibrary.color}`} />
                                <h2 className="text-xl font-bold text-[#F2F1E6]">{documentLibrary.title}</h2>
                            </div>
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

                        <div className="bg-[#005859]/70 p-6 rounded-lg shadow-lg">
                             <div className="flex items-center mb-4">
                                <GlobeIcon className="w-7 h-7 text-[#91CB7E] mr-3" />
                                <h2 className="text-xl font-bold text-[#F2F1E6]">Regulatory Newsfeed</h2>
                            </div>
                            <a href="#" className="block group">
                                <div className="w-full h-32 bg-white rounded-md mb-3 flex items-center justify-center p-2">
                                    <img src={newsfeed.image} alt={newsfeed.title} className="w-full h-auto max-h-32 object-cover rounded-md" />
                                </div>
                                <h3 className="font-semibold text-[#E0E9CE] group-hover:text-[#91CB7E]">{newsfeed.title}</h3>
                                <p className="text-sm text-slate-400 line-clamp-2">{newsfeed.content}</p>
                            </a>
                        </div>
                        
                        <a href="#" className="bg-[#005859]/70 p-4 rounded-lg shadow-lg flex items-center transition-all duration-300 hover:shadow-[#91CB7E]/20 hover:ring-1 hover:ring-[#91CB7E] transform hover:-translate-y-1">
                            <bottomSidebarLink.icon className={`w-8 h-8 mr-4 ${bottomSidebarLink.color}`} />
                            <h3 className="text-lg font-bold text-[#F2F1E6]">{bottomSidebarLink.title}</h3>
                        </a>

                    </aside>

                    {/* Main Content */}
                    <main className="lg:col-span-8">
                        <div className="bg-[#005859]/70 p-8 rounded-lg shadow-lg space-y-8">
                            <div>
                                <h2 className="text-3xl font-bold text-[#91CB7E] mb-4">{mainContent.title}</h2>
                                {mainContent.sections.map(section => (
                                    <div key={section.heading} className="mb-6">
                                        <h3 className="text-2xl font-semibold text-[#F2F1E6] mb-2">{section.heading}</h3>
                                        {section.subheading && <p className="text-lg text-[#E0E9CE] font-medium mb-3">{section.subheading}</p>}
                                        <p className="text-slate-400 leading-relaxed">{section.body}</p>
                                        {section.list && (
                                            <ul className="list-disc list-inside space-y-2 mt-4 text-[#E0E9CE]">
                                                {section.list.map(item => <li key={item}>{item}</li>)}
                                            </ul>
                                        )}
                                    </div>
                                ))}
                            </div>
                            
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-6 border-t border-slate-700">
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

export default RegulatoryPage;