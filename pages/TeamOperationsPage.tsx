import React from 'react';
import EngagementHubHeader from '../components/EngagementHubHeader';
import { RoutePath } from '../constants';
import { 
    UsersIcon, 
    NewspaperIcon, 
    DocumentIcon, 
    GlobeIcon, 
    EnvelopeIcon,
    TruckIcon,
    CalendarIcon,
    ArrowDownTrayIcon
} from '../components/Icons';

const sidebarLinks = [
    { title: 'Meet the Operations Team', icon: UsersIcon, color: 'text-[#91CB7E]' },
    { title: 'Logistics News', icon: NewspaperIcon, color: 'text-[#91CB7E]' },
];

const documentLibrary = {
    title: 'Document Library',
    icon: DocumentIcon,
    color: 'text-[#d8a95f]',
    categories: [
        { title: 'Freight', files: 0 },
        { title: 'Schedules', files: 0 },
        { title: 'Protocols', files: 0 },
    ]
};

const newsfeed = {
    title: "DHL and F1 extend partnership to deliver a more sustainable future",
    content: "The renewed partnership will see DHL introduce a fleet of 18 new biofuel-powered trucks for the European leg of the season...",
    image: "https://www.motorsportweek.com/wp-content/uploads/2025/04/Carlos-Sainz-Williams-Ferrari.webp",
};

const bottomSidebarLink = {
    title: 'Email Operations',
    icon: EnvelopeIcon,
    color: 'text-[#d8a95f]'
};

const mainContent = {
    title: "The Race Before the Race",
    sections: [
        {
            heading: "Mastering the Art of Grand Prix Logistics",
            subheading: "Delivering the team and technology to every corner of the globe, ready to perform.",
            body: "The Team Operations department is the backbone of Williams Racing's trackside performance. Long before the cars hit the track, our team is engaged in 'the race before the race'—a massive logistical undertaking to transport over 50 tons of freight, build a state-of-the-art garage, and manage all personnel and resources for a Grand Prix weekend. From customs and freight forwarding to pit stop choreography and tyre management, our programme ensures that the entire race team has everything it needs to operate at the highest level, flawlessly and efficiently."
        },
        {
            heading: "Core Operational Responsibilities",
            body: "Flawless execution is our mantra. The operations team is responsible for the seamless integration of all trackside activities, creating a stable platform for the drivers and engineers to extract performance. Our responsibilities are vast and varied:",
            list: [
                "Managing global logistics and freight for all 24 races on the calendar.",
                "Executing the precise build and pack-down of the garage and hospitality units.",
                "Coordinating all team travel, accommodation, and on-the-ground transport.",
                "Perfecting pit stop procedures through constant practice and analysis to achieve sub-2-second stops."
            ]
        }
    ]
};

const actionCards = [
    { title: 'Freight & Logistics', icon: TruckIcon, color: 'bg-[#91CB7E] hover:bg-opacity-80' },
    { title: 'Race Weekend Schedule', icon: CalendarIcon, color: 'bg-[#91CB7E] hover:bg-opacity-80' }
];

const TeamOperationsPage: React.FC = () => {
    const breadcrumbs = [
        { label: 'Engagement Hub', path: RoutePath.OCM_CONFIG },
        { label: 'Portfolio & Programmes' },
        { label: 'The Programmes' },
        { label: 'Team Operations' }
    ];

    return (
        <div className="animate-fade-in">
            <EngagementHubHeader
                title="Team Operations"
                subtitle="Executing flawless race weekends through meticulous planning and trackside execution."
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
                                <h2 className="text-xl font-bold text-[#F2F1E6]">Operations Newsfeed</h2>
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

export default TeamOperationsPage;