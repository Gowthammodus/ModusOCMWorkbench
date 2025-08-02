import React from 'react';
import EngagementHubHeader from '../components/EngagementHubHeader';
import { RoutePath } from '../constants';
import { 
    UsersIcon, 
    NewspaperIcon, 
    DocumentIcon, 
    GlobeIcon, 
    EnvelopeIcon,
    PlayIcon,
    CalendarIcon,
    ArrowDownTrayIcon
} from '../components/Icons';

const sidebarLinks = [
    { title: 'Meet the Test Team', icon: UsersIcon, color: 'text-[#91CB7E]' },
    { title: 'Testing News', icon: NewspaperIcon, color: 'text-[#91CB7E]' },
];

const documentLibrary = {
    title: 'Document Library',
    icon: DocumentIcon,
    color: 'text-[#d8a95f]',
    categories: [
        { title: 'Simulator', files: 0 },
        { title: 'Wind Tunnel', files: 0 },
        { title: 'Track Data', files: 0 },
    ]
};

const newsfeed = {
    title: "How F1's new sliding scale aero testing rules work",
    content: "The aerodynamic testing regulations (ATR) dictate how much wind tunnel and CFD time teams are allocated, with a handicap system to help level the field...",
    image: "https://www.racefans.net/wp-content/uploads/2020/06/racefansdotnet-20200601-163449-2-e1604482623598.jpg",
};

const bottomSidebarLink = {
    title: 'Email Test Team',
    icon: EnvelopeIcon,
    color: 'text-[#d8a95f]'
};

const mainContent = {
    title: "From Virtual to Reality",
    sections: [
        {
            heading: "Validating Performance Before it Hits the Track",
            subheading: "Harnessing the power of simulation and data to accelerate car development.",
            body: "The Testing programme is the critical bridge between design and reality at Williams Racing. With on-track testing heavily restricted in modern Formula 1, our ability to accurately predict and validate performance in a virtual environment is paramount. Our state-of-the-art Driver-in-the-Loop (DIL) simulator, advanced CFD clusters, and wind tunnel are the primary tools in our arsenal. We run thousands of simulations to test new components, refine car setup, and prepare our drivers for the unique challenges of each circuit, ensuring we arrive at a race weekend with a competitive and well-understood package."
        },
        {
            heading: "The Correlation Challenge",
            body: "The ultimate goal of our testing programme is to achieve perfect correlation—ensuring that the car's performance in the virtual world (CFD and simulator) matches its performance in the real world (wind tunnel and track). This is a complex, ongoing challenge that requires meticulous data analysis. Our core objectives are:",
            list: [
                "To refine vehicle dynamics models for the most realistic simulator experience.",
                "To maximize the learning from every minute of allocated wind tunnel time under the ATR.",
                "To structure on-track test sessions (like FP1) to gather high-quality data for correlation.",
                "To provide drivers and engineers with reliable data to make informed setup decisions."
            ]
        }
    ]
};

const actionCards = [
    { title: 'Simulator Schedule', icon: PlayIcon, color: 'bg-[#91CB7E] hover:bg-opacity-80' },
    { title: 'Wind Tunnel Bookings', icon: CalendarIcon, color: 'bg-[#91CB7E] hover:bg-opacity-80' }
];

const TestingPage: React.FC = () => {
    const breadcrumbs = [
        { label: 'Engagement Hub', path: RoutePath.OCM_CONFIG },
        { label: 'Portfolio & Programmes' },
        { label: 'The Programmes' },
        { label: 'Testing' }
    ];

    return (
        <div className="animate-fade-in">
            <EngagementHubHeader
                title="Testing"
                subtitle="Validating performance through simulation, wind tunnel, and on-track programmes."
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
                                <h2 className="text-xl font-bold text-[#F2F1E6]">Testing Newsfeed</h2>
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

export default TestingPage;