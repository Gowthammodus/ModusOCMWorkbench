
import React from 'react';
import EngagementHubHeader from '../components/EngagementHubHeader';
import { RoutePath } from '../constants';
import { NewspaperIcon, DocumentIcon, GlobeIcon, ArrowDownTrayIcon, ArrowUpTrayIcon } from '../components/Icons';

// Mock data based on the image
const roadmapNewsfeedItems = [
    {
        title: "Texas artist Bode Robinson brings her magic to F1 Academy",
        content: "At its heart, F1 Academy aims to bring inspiring young girls and women...",
        image: "https://res.cloudinary.com/prod-f2f3/ar_16:9,c_fill,dpr_1.0,f_auto,g_auto,h_563,w_1000/v1/FA/Global/articles/2023/10_October/MicrosoftTeams-image_4",
    },
];

const latestNewsItems = [
    {
        title: "Albon Secures Points Finish in Thrilling Monaco GP",
        content: "Alex Albon delivered a stellar performance to finish P9, bringing home crucial points for the team.",
    },
    {
        title: "Williams Racing and Komatsu Announce Multi-Year Partnership",
        content: "The partnership will see Komatsu branding on the FW46 and team apparel.",
    },
    {
        title: "Logan Sargeant Reflects on Imola Performance",
        content: "The American driver discusses the challenges and learnings from the Emilia Romagna Grand Prix.",
    },
];

const documentLibraryItems = [
    { 
        title: "Communication", 
        files: [
            { name: "2026 Comms Strategy.pdf", size: "1.2MB" },
            { name: "Stakeholder Engagement Map v2.xlsx", size: "300KB" }
        ] 
    },
    { 
        title: "Training", 
        files: [
            { name: "Module 1 - Leadership Intro.pptx", size: "5.4MB" },
            { name: "Module 2 - Technical Regs.pptx", size: "8.1MB" }
        ] 
    },
    { 
        title: "Other", 
        files: [] 
    },
];


const AboutRoadmapPage: React.FC = () => {
    const breadcrumbs = [
        { label: 'Engagement Hub', path: RoutePath.OCM_CONFIG },
        { label: 'Portfolio & Programmes' },
        { label: 'About Roadmap to 2026' },
    ];

    return (
        <div className="animate-fade-in">
            <EngagementHubHeader
                title="Portfolio & Programmes"
                subtitle="A comprehensive overview of our strategic roadmap towards the 2026 season."
                breadcrumbs={breadcrumbs}
            />
            <div className="container mx-auto px-4 sm:px-6 lg:px-8 pb-8">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                    {/* Left Sidebar */}
                    <aside className="lg:col-span-4 space-y-8">
                        {/* Latest News */}
                        <div className="bg-[#005859]/70 p-6 rounded-lg shadow-lg">
                            <div className="flex items-center mb-4">
                                <NewspaperIcon className="w-7 h-7 text-[#91CB7E] mr-3" />
                                <h2 className="text-xl font-bold text-[#F2F1E6]">Latest News</h2>
                            </div>
                            <div className="space-y-4">
                               {latestNewsItems.map((item, index) => (
                                    <a href="#" key={index} className="block group p-2 -m-2 rounded-lg hover:bg-slate-700/50 transition-colors">
                                        <h3 className="font-semibold text-[#E0E9CE] group-hover:text-[#91CB7E] transition-colors">{item.title}</h3>
                                        <p className="text-sm text-slate-400 line-clamp-2">{item.content}</p>
                                    </a>
                               ))}
                            </div>
                        </div>

                        {/* Document Library */}
                        <div className="bg-[#005859]/70 p-6 rounded-lg shadow-lg">
                            <div className="flex items-center mb-4">
                                <DocumentIcon className="w-7 h-7 text-[#d8a95f] mr-3" />
                                <h2 className="text-xl font-bold text-[#F2F1E6]">Document Library</h2>
                            </div>
                            <div className="space-y-4">
                                {documentLibraryItems.map(category => (
                                    <div key={category.title}>
                                        <h4 className="font-semibold text-slate-300 mb-2">{category.title}</h4>
                                        <ul className="space-y-2">
                                            {category.files.length > 0 ? (
                                                category.files.map(file => (
                                                    <li key={file.name} className="flex items-center justify-between bg-slate-700/50 p-2 rounded-md hover:bg-slate-700 transition-colors">
                                                        <a href="#" className="flex items-center text-sm text-[#E0E9CE] hover:text-[#91CB7E] flex-grow">
                                                          <ArrowDownTrayIcon className="w-4 h-4 mr-2 flex-shrink-0" />
                                                          {file.name}
                                                        </a>
                                                        <span className="text-xs text-slate-400 flex-shrink-0">{file.size}</span>
                                                    </li>
                                                ))
                                            ) : (
                                                <li className="text-sm text-slate-500 italic p-2">No files uploaded.</li>
                                            )}
                                        </ul>
                                    </div>
                                ))}
                            </div>
                            <div className="mt-6 border-t border-slate-700 pt-6">
                                <h4 className="font-semibold text-[#F2F1E6] mb-3">Upload a Document</h4>
                                <div className="flex flex-col sm:flex-row gap-4 items-stretch">
                                    <div className="flex-grow">
                                        <label htmlFor="doc-category" className="sr-only">Document Category</label>
                                        <select id="doc-category" className="w-full h-full bg-slate-700 border border-slate-600 rounded-md py-2 px-3 text-sm text-[#F2F1E6] focus:outline-none focus:ring-2 focus:ring-[#91CB7E]">
                                            {documentLibraryItems.map(cat => <option key={cat.title} value={cat.title}>{cat.title}</option>)}
                                        </select>
                                    </div>
                                    <button className="flex items-center justify-center bg-[#91CB7E] hover:bg-opacity-80 text-[#192C55] font-bold py-2 px-4 rounded-md transition-colors text-sm">
                                        <ArrowUpTrayIcon className="w-5 h-5 mr-2" />
                                        Upload File
                                    </button>
                                </div>
                            </div>
                        </div>

                        {/* Roadmap Newsfeed */}
                        <div className="bg-[#005859]/70 p-6 rounded-lg shadow-lg">
                             <div className="flex items-center mb-4">
                                <GlobeIcon className="w-7 h-7 text-[#d8a95f] mr-3" />
                                <h2 className="text-xl font-bold text-[#F2F1E6]">Roadmap Newsfeed</h2>
                            </div>
                            <div className="space-y-4">
                                {roadmapNewsfeedItems.map(item => (
                                     <a href="#" key={item.title} className="block group">
                                        <div className="w-full h-32 bg-white rounded-md mb-3 flex items-center justify-center p-2">
                                            <img src={item.image} alt={item.title} className="max-h-full max-w-full object-contain" />
                                        </div>
                                        <h3 className="font-semibold text-[#E0E9CE] group-hover:text-[#91CB7E]">{item.title}</h3>
                                        <p className="text-sm text-slate-400 line-clamp-2">{item.content}</p>
                                    </a>
                                ))}
                            </div>
                        </div>
                    </aside>

                    {/* Main Content */}
                    <main className="lg:col-span-8 space-y-8">
                         <div className="bg-[#005859]/70 p-4 rounded-lg shadow-lg flex flex-col">
                            <div className="relative aspect-video bg-black rounded-md overflow-hidden group">
                                <iframe    
                                    src="https://www.youtube.com/embed/YJ0NYHONwts" 
                                    title="F1 V4 - Latest People Video"
                                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                                    allowFullScreen
                                    className="w-full h-full"
                                ></iframe>
                            </div>
                            <div className="p-4">
                                <h3 className="text-lg font-bold text-[#F2F1E6]">Introduction to the Communication Portal </h3>
                                <p className="text-[#E0E9CE] mt-2 text-sm">Chris Woakes</p>
                                <p className="text-slate-400 text-sm">Added on 12 may</p>
                            </div>
                        </div>

                         <div className="bg-[#005859]/70 p-4 rounded-lg shadow-lg flex flex-col items-center justify-center">
                             <img src="https://www.packagingstrategies.com/ext/resources/ISSUES/2020/07-July/31-OpX-Wheeltransparent300dpi.jpg?1593709848" alt="Operational Effectiveness Diagram" className="w-full max-w-lg" />
                         </div>
                    </main>
                </div>
            </div>
        </div>
    );
};

export default AboutRoadmapPage;