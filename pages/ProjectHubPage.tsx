import React, { useContext, useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { DataContext } from '../contexts/DataContext';
import { HUB_CARDS } from '../data/hubCardData';
import { HubCard } from '../types';
import PowerBIReportModal from '../components/PowerBIReportModal';
import { RoutePath } from '../constants';

const HubActionCard: React.FC<{ card: HubCard; projectId: string; onReportClick: (url: string, title: string) => void; }> = ({ card, projectId, onReportClick }) => {
    const cardContent = (
        <>
            <div className="bg-slate-900/30 p-4 rounded-full self-start mb-4">
                <card.icon className="w-8 h-8 text-[#91CB7E]" />
            </div>
            <h3 className="text-lg font-bold text-white mb-2">{card.title}</h3>
            <p className="text-sm text-slate-300 flex-grow mb-4">{card.description}</p>
            <div className="mt-auto w-full text-center bg-slate-700/50 group-hover:bg-slate-700/80 text-white font-semibold py-2 px-4 rounded-md transition-colors duration-200">
                Explore Section
            </div>
        </>
    );

    const cardClasses = "bg-[#005859]/50 rounded-lg shadow-lg overflow-hidden p-6 flex flex-col items-start transition-all duration-300 hover:shadow-[#91CB7E]/20 hover:ring-1 hover:ring-[#91CB7E] transform hover:-translate-y-1 text-left h-full group";

    if (card.type === 'modal') {
        const targetPath = card.target.replace(/\s+/g, '');
        return <Link to={`/project/${projectId}/${targetPath}`} className={cardClasses}>{cardContent}</Link>;
    }
    
    if (card.type === 'report') {
        return <button onClick={() => onReportClick(card.target, card.title)} className={cardClasses}>{cardContent}</button>;
    }
    
    // type === 'link'
    return <Link to={card.target} className={cardClasses}>{cardContent}</Link>;
};


const ProjectHubPage: React.FC = () => {
    const { projectId } = useParams<{ projectId: string }>();
    const { projectDataMap, workbenchData } = useContext(DataContext);
    const navigate = useNavigate();

    const [isReportModalOpen, setIsReportModalOpen] = useState(false);
    const [reportConfig, setReportConfig] = useState<{ url: string; title: string } | null>(null);

    const projectData = projectId ? projectDataMap[projectId] : undefined;
    const workbenchItem = workbenchData.flatMap(g => g.items).find(i => i.id === projectId);

    if (!projectData || !workbenchItem) {
        React.useEffect(() => {
            navigate(RoutePath.OCM_PORTFOLIO_PROJECT_WORKBENCH, { replace: true });
        }, [navigate]);
        return null;
    }

    const handleReportClick = (url: string, title: string) => {
        setReportConfig({ url, title });
        setIsReportModalOpen(true);
    };

    return (
        <>
            <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 animate-fade-in">
                {/* Hero Section */}
                <div 
                    className="relative rounded-lg overflow-hidden mb-12 shadow-2xl h-64 md:h-80 bg-cover bg-center"
                    style={{ backgroundImage: `url(${workbenchItem.imageUrl})` }}
                >
                    <div className="absolute inset-0 bg-gradient-to-t from-[#003a3d]/90 via-[#003a3d]/60 to-transparent"></div>
                    <div className="relative h-full flex flex-col justify-end p-6 md:p-10">
                        <h1 className="text-3xl md:text-5xl font-bold tracking-tight text-white">{projectData.name}</h1>
                        <p className="mt-2 text-lg text-slate-200 max-w-3xl">{projectData.description}</p>
                    </div>
                </div>

                {/* Cards Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {HUB_CARDS.map(card => (
                        <HubActionCard 
                            key={card.id} 
                            card={card} 
                            projectId={projectId!}
                            onReportClick={handleReportClick}
                        />
                    ))}
                </div>
            </div>

            {isReportModalOpen && reportConfig && (
                <PowerBIReportModal
                    isOpen={isReportModalOpen}
                    onClose={() => setIsReportModalOpen(false)}
                    reportUrl={reportConfig.url}
                    title={reportConfig.title}
                />
            )}
        </>
    );
};

export default ProjectHubPage;
