
import React from 'react';
import { useParams, Link, Navigate } from 'react-router-dom';
import EngagementHubHeader from '../components/EngagementHubHeader';
import { RoutePath } from '../constants';
import { documentLibraryData } from '../data/documentLibraryData';
import { teamData } from '../data/teamData';
import { TeamMember } from '../types';
import { 
    DocumentIcon,
    EnvelopeIcon,
    PhoneIcon
} from '../components/Icons';

const MemberCard: React.FC<{ member: TeamMember }> = ({ member }) => (
    <div className="bg-slate-800/50 rounded-lg shadow-lg overflow-hidden ring-1 ring-slate-700 grid grid-cols-1 md:grid-cols-12 gap-6 p-6 animate-fade-in">
        <div className="md:col-span-5 lg:col-span-4">
            <div className="bg-gradient-to-br from-[#91CB7E] to-[#005859] p-1 rounded-lg shadow-lg">
                <img src={member.avatarUrl} alt={member.name} className="w-full h-auto object-cover rounded-md" />
            </div>
            <div className="mt-4 space-y-2 text-sm">
                <a href={`mailto:${member.email}`} className="flex items-center text-slate-300 hover:text-[#91CB7E] transition-colors">
                    <EnvelopeIcon className="w-5 h-5 mr-3 flex-shrink-0" />
                    <span>{member.email}</span>
                </a>
                <div className="flex items-center text-slate-300">
                    <PhoneIcon className="w-5 h-5 mr-3 flex-shrink-0" />
                    <span>{member.phone}</span>
                </div>
            </div>
        </div>
        <div className="md:col-span-7 lg:col-span-8">
            <h3 className="text-2xl font-bold text-[#F2F1E6]">{member.name}</h3>
            <p className="text-lg font-semibold text-[#91CB7E]">{member.role}</p>

            <div className="mt-6 space-y-4 text-[#E0E9CE] text-sm">
                <div>
                    <h4 className="font-bold text-[#F2F1E6] mb-1">Previous role or elsewhere</h4>
                    <p>{member.previousRole.title}, {member.previousRole.company}</p>
                </div>
                <div>
                    <h4 className="font-bold text-[#F2F1E6] mb-1">Something fun / interesting fact about you</h4>
                    <p className="leading-relaxed">{member.funFact}</p>
                </div>
            </div>
        </div>
    </div>
);

const MeetTheTeamPage: React.FC = () => {
    const { departmentId } = useParams<{ departmentId: string }>();

    const selectedDepartment = documentLibraryData.find(d => d.id === departmentId);
    
    if (!selectedDepartment) {
        // Redirect to a default or error page if departmentId is invalid
        const firstDepartmentId = documentLibraryData[0]?.id || '';
        return <Navigate to={`/team/${firstDepartmentId}`} replace />;
    }
    
    const members = teamData[selectedDepartment.id] || [];

    const breadcrumbs = [
        { label: 'Engagement Hub', path: RoutePath.OCM_CONFIG },
        { label: 'Meet the Team' },
        { label: selectedDepartment.name },
    ];
    
    return (
        <div className="animate-fade-in">
            <EngagementHubHeader
                title="Meet the Team"
                subtitle="Get to know the dedicated individuals who power Williams Racing."
                breadcrumbs={breadcrumbs}
            />
            <div className="container mx-auto px-4 sm:px-6 lg:px-8 pb-12">
                <div className="bg-[#005859] text-white p-4 rounded-lg flex items-center shadow-lg mb-8">
                    <DocumentIcon className="w-8 h-8 mr-4" />
                    <h1 className="text-2xl font-bold">{selectedDepartment.name}</h1>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                    {/* Left Sidebar */}
                    <aside className="lg:col-span-4 xl:col-span-3">
                        <div className="bg-slate-900/50 rounded-lg shadow-lg p-2 ring-1 ring-slate-700">
                            <ul className="space-y-1">
                                {documentLibraryData.map(item => {
                                    const isActive = item.id === selectedDepartment.id;
                                    const baseColor = item.colorClass || 'bg-slate-800 hover:bg-slate-700/80';
                                    return (
                                        <li key={item.id}>
                                            <Link
                                              to={`/team/${item.id}`}
                                              className={`w-full flex items-center p-3 my-1 rounded-md transition-all duration-200 text-white transform hover:translate-x-1 ${baseColor} ${isActive ? 'ring-2 ring-[#91CB7E] shadow-lg' : 'shadow-md'}`}
                                            >
                                                <item.icon className="w-6 h-6 mr-4 flex-shrink-0" />
                                                <span className="font-semibold">{item.name}</span>
                                            </Link>
                                        </li>
                                    )
                                })}
                            </ul>
                        </div>
                    </aside>

                    {/* Main Content */}
                    <main className="lg:col-span-8 xl:col-span-9">
                        <div className="space-y-8">
                            {members.length > 0 ? (
                                members.map(member => <MemberCard key={member.id} member={member} />)
                            ) : (
                                <div className="bg-slate-800/50 rounded-lg p-12 text-center text-slate-400">
                                    <h3 className="text-xl font-semibold">Team information coming soon.</h3>
                                    <p>Profiles for the {selectedDepartment.name} department are being updated.</p>
                                </div>
                            )}
                        </div>
                    </main>
                </div>
            </div>
        </div>
    );
};

export default MeetTheTeamPage;