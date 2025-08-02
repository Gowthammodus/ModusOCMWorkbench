
import React, { useState } from 'react';
import EngagementHubHeader from '../components/EngagementHubHeader';
import { RoutePath } from '../constants';
import { newslettersData } from '../data/newslettersData';
import { Newsletter } from '../types';
import { GlobeIcon, UsersIcon } from '../components/Icons';


const NewslettersPage: React.FC = () => {
    const [selectedNewsletter, setSelectedNewsletter] = useState<Newsletter>(newslettersData[0]);

    const breadcrumbs = [
        { label: 'Engagement Hub', path: RoutePath.OCM_CONFIG },
        { label: 'News & Insights' },
        { label: 'Newsletters' },
    ];

    return (
        <div className="animate-fade-in">
            <EngagementHubHeader
                title="News & Insights"
                subtitle="Browse the archive of our team newsletters and stay up-to-date."
                breadcrumbs={breadcrumbs}
            />
            <div className="container mx-auto px-4 sm:px-6 lg:px-8 pb-12">
                 <div className="bg-[#005859] text-white p-4 rounded-lg flex items-center shadow-lg mb-8">
                    <GlobeIcon className="w-8 h-8 mr-4" />
                    <h1 className="text-2xl font-bold">Newsletters Archive</h1>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                    {/* Main Content */}
                    <main className="lg:col-span-8">
                        <div className="bg-slate-800/50 rounded-lg shadow-xl overflow-hidden ring-1 ring-slate-700">
                           <div className="relative">
                               <img 
                                   src={selectedNewsletter.imageUrl} 
                                   alt={`Newsletter for ${selectedNewsletter.date}`} 
                                   className="w-full h-auto object-contain"
                               />
                               <div className="absolute bottom-0 left-0 right-0 p-4 bg-[#005859]/90 backdrop-blur-sm">
                                   <h2 className="text-2xl font-bold text-white text-center">{selectedNewsletter.date}</h2>
                               </div>
                           </div>
                        </div>
                    </main>

                    {/* Right Sidebar - Archive */}
                    <aside className="lg:col-span-4">
                        <div className="bg-slate-800/70 rounded-lg shadow-lg ring-1 ring-slate-700/50 sticky top-20">
                            <div className="p-4 border-b border-slate-700">
                                <h2 className="text-lg font-semibold text-white">Archive</h2>
                            </div>
                            <div className="p-4 space-y-3 max-h-[70vh] overflow-y-auto">
                               {newslettersData.map(newsletter => {
                                   const isSelected = newsletter.id === selectedNewsletter.id;
                                   return (
                                        <button 
                                            key={newsletter.id} 
                                            onClick={() => setSelectedNewsletter(newsletter)}
                                            className={`w-full flex items-center p-3 rounded-lg text-left transition-all duration-200 ${
                                                isSelected 
                                                    ? 'bg-[#91CB7E]/20 ring-2 ring-[#91CB7E] shadow-lg' 
                                                    : 'bg-slate-800 hover:bg-slate-700/70'
                                            }`}
                                        >
                                            <div className="w-20 h-16 flex-shrink-0 mr-4 bg-slate-700 rounded-md overflow-hidden">
                                                <img src={newsletter.imageUrl} alt={newsletter.date} className="w-full h-full object-cover"/>
                                            </div>
                                            <div>
                                                <div className="w-16 h-16 bg-slate-700/50 rounded-lg flex items-center justify-center flex-shrink-0 mr-4 border-2 border-slate-600">
                                                    <UsersIcon className="w-10 h-10 text-slate-500" />
                                                </div>
                                            </div>
                                            <div>
                                                <p className={`font-bold text-lg ${isSelected ? 'text-[#91CB7E]' : 'text-[#F2F1E6]'}`}>{newsletter.date}</p>
                                            </div>
                                        </button>
                                   )
                               })}
                            </div>
                        </div>
                    </aside>
                </div>
            </div>
        </div>
    );
};

export default NewslettersPage;