import React from 'react';
import EngagementHubHeader from '../components/EngagementHubHeader';
import { RoutePath } from '../constants';
import { 
    UsersIcon, 
    NewspaperIcon, 
    DocumentIcon, 
    GlobeIcon, 
    EnvelopeIcon,
    AtSymbolIcon,
    CalendarIcon,
    ArrowDownTrayIcon
} from '../components/Icons';

// Mock data for the page, based on the provided image
const sidebarLinks = [
    { title: 'Meet the Design Team', icon: UsersIcon, color: 'text-[#91CB7E]' },
    { title: 'Design News', icon: NewspaperIcon, color: 'text-[#91CB7E]' },
];

const documentLibrary = {
    title: 'Document Library',
    icon: DocumentIcon,
    color: 'text-[#d8a95f]',
    categories: [
        { title: 'Communication', files: 0 },
        { title: 'Training', files: 0 },
        { title: 'Other', files: 0 },
    ]
};

const designNewsfeed = {
    title: "Texas artist Bode Robinson brings her magic to F1 Academy",
    content: "At its heart, F1 Academy aims to bring inspiring young girls and women...",
    image: "https://res.cloudinary.com/prod-f2f3/ar_16:9,c_fill,dpr_1.0,f_auto,g_auto,h_563,w_1000/v1/FA/Global/articles/2023/10_October/MicrosoftTeams-image_4",
};

const bottomSidebarLink = {
    title: 'Email Design',
    icon: EnvelopeIcon,
    color: 'text-[#d8a95f]'
};

const mainContent = {
    title: "The Roadmap is Accelerating",
    sections: [
        {
            heading: "Roadmap to 2026: Performance Evolution Programme",
            subheading: "Building an agile, high-performing, and future-ready Formula 1 organization.",
            body: "In the ever-evolving world of Formula 1, performance goes beyond the car—it’s about how teams, systems, people, and strategies come together under pressure. As regulations change, technology advances, and sustainability demands grow, the Performance Evolution Programme is designed to ensure our people, processes, and culture stay ahead of the curve."
        },
        {
            heading: "Why Performance Evolution?",
            body: "The F1 landscape is becoming increasingly complex—with tighter budgets under cost caps, rapid tech changes like AI and telemetry analytics, and a relentless race calendar. To thrive in this environment, we must evolve how we operate both on and off the track. The Performance Evolution Programme will give us the tools, systems, and capabilities to:",
            list: [
                "Navigate regulatory changes smoothly",
                "Empower teams to adapt quickly"
            ]
        }
    ]
};

const actionCards = [
    { title: 'Design DebWeb', icon: AtSymbolIcon, color: 'bg-[#91CB7E] hover:bg-opacity-80' },
    { title: "What's On?", icon: CalendarIcon, color: 'bg-[#91CB7E] hover:bg-opacity-80' }
];


const DesignDevelopmentPage: React.FC = () => {
    const breadcrumbs = [
        { label: 'Engagement Hub', path: RoutePath.OCM_CONFIG },
        { label: 'Portfolio & Programmes' },
        { label: 'The Programmes' },
        { label: 'Design development' }
    ];

    return (
        <div className="animate-fade-in">
            <EngagementHubHeader
                title="Design development"
                subtitle="Driving innovation and performance through advanced engineering and collaborative design processes."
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
                        
                        {/* Document Library */}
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

                        {/* Design Newsfeed */}
                        <div className="bg-[#005859]/70 p-6 rounded-lg shadow-lg">
                             <div className="flex items-center mb-4">
                                <GlobeIcon className="w-7 h-7 text-[#91CB7E] mr-3" />
                                <h2 className="text-xl font-bold text-[#F2F1E6]">Design Newsfeed</h2>
                            </div>
                            <a href="#" className="block group">
                                <div className="w-full h-32 bg-white rounded-md mb-3 flex items-center justify-center p-2">
                                    <img src={designNewsfeed.image} alt={designNewsfeed.title} className="w-full h-auto max-h-32 object-cover rounded-md" />
                                </div>
                                <h3 className="font-semibold text-[#E0E9CE] group-hover:text-[#91CB7E]">{designNewsfeed.title}</h3>
                                <p className="text-sm text-slate-400 line-clamp-2">{designNewsfeed.content}</p>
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

export default DesignDevelopmentPage;