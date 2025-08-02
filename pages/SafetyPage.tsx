import React from 'react';
import EngagementHubHeader from '../components/EngagementHubHeader';
import { RoutePath } from '../constants';
import { 
    UsersIcon, 
    NewspaperIcon, 
    DocumentIcon, 
    GlobeIcon, 
    EnvelopeIcon,
    ShieldCheckIcon,
    ArrowDownTrayIcon,
    DocumentDuplicateIcon
} from '../components/Icons';

const sidebarLinks = [
    { title: 'Meet the Safety Team', icon: UsersIcon, color: 'text-[#91CB7E]' },
    { title: 'Safety Bulletins', icon: NewspaperIcon, color: 'text-[#91CB7E]' },
];

const documentLibrary = {
    title: 'Document Library',
    icon: DocumentIcon,
    color: 'text-[#d8a95f]',
    categories: [
        { title: 'Protocols', files: 0 },
        { title: 'Audits', files: 0 },
        { title: 'Incidents', files: 0 },
    ]
};

const newsfeed = {
    title: "Inside the FIA's new F1 helmet safety standard for 2025",
    content: "The new standard, called FIA 8860-2018-ABP, introduces increased ballistic protection and an extended area of protection...",
    image: "https://arkmfa.org/site/assets/files/15494/williamsf1_87332_hires_2.0x700.jpg",
};

const bottomSidebarLink = {
    title: 'Email Safety Dept.',
    icon: EnvelopeIcon,
    color: 'text-[#d8a95f]'
};

const mainContent = {
    title: "A Commitment to Zero Harm",
    sections: [
        {
            heading: "Safety as Our Highest Priority",
            subheading: "Integrating world-class safety protocols from the factory floor to the Formula 1 grid.",
            body: "In a sport defined by speed, safety is the non-negotiable foundation upon which all performance is built. The Safety programme at Williams Racing is dedicated to protecting our most valuable assets: our people. This extends from our drivers, who are protected by cutting-edge technology like the Halo and the carbon-fibre survival cell, to every team member working at the track or in our factory at Grove. We foster a proactive safety culture, where risks are identified, assessed, and mitigated through rigorous processes and continuous training."
        },
        {
            heading: "Our Key Safety Pillars",
            body: "Our approach to safety is comprehensive, covering all aspects of our operations and contributing to the wider sport's safety development. We focus on:",
            list: [
                "Exceeding FIA safety standards in car construction, including crash structures and driver equipment.",
                "Implementing and enforcing strict Health & Safety (H&S) protocols within our manufacturing and assembly facilities.",
                "Conducting continuous risk assessments for all trackside operations, including pit stops and garage procedures.",
                "Collaborating with the FIA and other teams to contribute data and research towards future safety innovations."
            ]
        }
    ]
};

const actionCards = [
    { title: 'Incident Reporting', icon: DocumentDuplicateIcon, color: 'bg-[#91CB7E] hover:bg-opacity-80' },
    { title: 'Safety Audits', icon: ShieldCheckIcon, color: 'bg-[#91CB7E] hover:bg-opacity-80' }
];

const SafetyPage: React.FC = () => {
    const breadcrumbs = [
        { label: 'Engagement Hub', path: RoutePath.OCM_CONFIG },
        { label: 'Portfolio & Programmes' },
        { label: 'The Programmes' },
        { label: 'Safety' }
    ];

    return (
        <div className="animate-fade-in">
            <EngagementHubHeader
                title="Safety"
                subtitle="Ensuring the highest standards of safety for our drivers, personnel, and operations."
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
                                <h2 className="text-xl font-bold text-[#F2F1E6]">Safety Newsfeed</h2>
                            </div>
                            <a href="#" className="block group">
                                <div className="w-full h-32 bg-slate-700 rounded-md mb-3 flex items-center justify-center p-2">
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

export default SafetyPage;