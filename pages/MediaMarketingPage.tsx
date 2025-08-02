import React from 'react';
import EngagementHubHeader from '../components/EngagementHubHeader';
import { RoutePath } from '../constants';
import { 
    UsersIcon, 
    NewspaperIcon, 
    DocumentIcon, 
    GlobeIcon, 
    EnvelopeIcon,
    BriefcaseIcon,
    CalendarIcon,
    ArrowDownTrayIcon
} from '../components/Icons';

const sidebarLinks = [
    { title: 'Meet the Marketing Team', icon: UsersIcon, color: 'text-[#91CB7E]' },
    { title: 'Media News', icon: NewspaperIcon, color: 'text-[#91CB7E]' },
];

const documentLibrary = {
    title: 'Document Library',
    icon: DocumentIcon,
    color: 'text-[#d8a95f]',
    categories: [
        { title: 'Brand', files: 0 },
        { title: 'Partners', files: 0 },
        { title: 'Press', files: 0 },
    ]
};

const newsfeed = {
    title: "Williams Racing and Duracell Launch 'Race Ready' Campaign",
    content: "The new campaign gives fans a behind-the-scenes look at the power and preparation required for a Grand Prix weekend...",
    image: "https://www.motorsinside.com/miniature/2024/1000_edito_09XTWWm5f_Ktc3kItRJ_hgQSOsceqN5u_j1EmWq_P0MN.webp",
};

const bottomSidebarLink = {
    title: 'Email Media',
    icon: EnvelopeIcon,
    color: 'text-[#d8a95f]'
};

const mainContent = {
    title: "Connecting with a Global Audience",
    sections: [
        {
            heading: "Telling the Williams Racing Story",
            subheading: "Engaging our fans, celebrating our heritage, and building powerful partnerships.",
            body: "The Media and Marketing department is the voice of Williams Racing. Our programme is dedicated to connecting with our millions of fans around the world, sharing the passion and dedication that defines our team. We create compelling content for our digital platforms, manage relationships with global media, and work closely with our commercial partners to deliver value and build lasting brand associations. From behind-the-scenes race weekend content to major partnership announcements, our goal is to bring the excitement of Formula 1 and the spirit of Williams to our audience."
        },
        {
            heading: "Our Strategic Marketing Goals",
            body: "In the modern era of Formula 1, fan engagement and brand visibility are more important than ever. Our marketing strategy is designed to grow our audience, deepen fan loyalty, and provide a world-class platform for our partners. This includes:",
            list: [
                "Creating innovative digital content to engage fans on social media platforms.",
                "Developing and executing partner activation campaigns that showcase their brands.",
                "Securing positive media coverage and managing communications for the team.",
                "Leveraging the team's heritage and future ambitions to build a powerful brand narrative."
            ]
        }
    ]
};

const actionCards = [
    { title: 'Content Calendar', icon: CalendarIcon, color: 'bg-[#91CB7E] hover:bg-opacity-80' },
    { title: 'Partner Portal', icon: BriefcaseIcon, color: 'bg-[#91CB7E] hover:bg-opacity-80' }
];

const MediaMarketingPage: React.FC = () => {
    const breadcrumbs = [
        { label: 'Engagement Hub', path: RoutePath.OCM_CONFIG },
        { label: 'Portfolio & Programmes' },
        { label: 'The Programmes' },
        { label: 'Media and Marketing' }
    ];

    return (
        <div className="animate-fade-in">
            <EngagementHubHeader
                title="Media & Marketing"
                subtitle="Connecting with our global fanbase and partners to build the Williams Racing brand."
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
                                <h2 className="text-xl font-bold text-[#F2F1E6]">Marketing Newsfeed</h2>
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

export default MediaMarketingPage;