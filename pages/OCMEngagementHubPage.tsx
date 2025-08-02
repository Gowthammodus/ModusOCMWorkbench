import React from 'react';
import EngagementHubHeader from '../components/EngagementHubHeader';
import {
    BriefcaseIcon,
    CogIcon,
    ChartIcon,
    QuestionMarkCircleIcon,
    CalendarIcon,
    NewspaperIcon,
    UsersIcon,
    FolderIcon,
    WrenchIcon,
    GlobeIcon,
    F1CarIcon,
    ChevronUpIcon,
} from '../components/Icons';
import ChatBot from '../components/ChatBot';

const quickActions = [
    { title: 'Transformation Management', icon: BriefcaseIcon, path: '#' },
    { title: 'Operating Model', icon: CogIcon, path: '#' },
    { title: 'Value Chain Analysis', icon: ChartIcon, path: '#' },
    { title: 'Portfolio Management', icon: FolderIcon, path: '#' },
    { title: 'Business Model Management', icon: WrenchIcon, path: '#' },
    { title: 'Change Management', icon: UsersIcon, path: '#' }
];

const newsItems = [
    { title: "Oliver Bearman: A Race In My Words", content: "Oliver Bearman's certainly been keeping himself busy during the break...", image: "https://www.total-motorsport.com/wp-content/uploads/2024/05/1020178027-SUT-20240516-GP2407_080648DSC_3407-701-scaled.jpg" },
    { title: "will.i.am releases new F1-inspired single 'LET'S GO'", content: "Hot on the heels of his single THE FORMULA – released earlier this...", image: "https://static.wikia.nocookie.net/f1wikia/images/4/4d/Williams.webp/revision/latest?cb=20220216091556"},
    { title: "Sainz Comments on Williams Outqualifying Ferrari at Imola", content: "Sainz shared his thoughts on the competitive pace of the Williams car after another strong qualifying session.", image: "https://i0.wp.com/thejudge13.com/wp-content/uploads/2024/06/sainz-in-williams-outfit.jpeg?resize=470%2C313&ssl=1"}
];

const keyInitiatives = [
    { 
        title: "Thrive in Car Tech", 
        description: "Driving innovation in our vehicle technology.",
        icon: F1CarIcon, 
        path: '#' 
    },
    { 
        title: "Marketing Initiatives", 
        description: "Updates on brand and marketing campaigns.",
        icon: ChartIcon, 
        path: '#' 
    },
    { 
        title: "Build Partner Relationships", 
        description: "Strengthening our key partnerships.",
        icon: UsersIcon, 
        path: '#' 
    },
    { 
        title: "Grow the Business", 
        description: "Strategies for business development.",
        icon: ChevronUpIcon, 
        path: '#' 
    },
    { 
        title: "Consumer Impacts", 
        description: "How our work affects fans and consumers.",
        icon: UsersIcon, 
        path: '#' 
    },
    { 
        title: "Thrive with People", 
        description: "Fostering a culture of success and wellbeing.",
        icon: UsersIcon, 
        path: '#' 
    }
];

const rightColumnCards = [
    { 
        title: "What's On?", 
        description: "View upcoming events & key dates.",
        icon: CalendarIcon, 
        path: '#' 
    },
    { 
        title: "Feedback & FAQ", 
        description: "Got questions? Find answers here.",
        icon: QuestionMarkCircleIcon, 
        path: '#' 
    },
    { 
        title: "Across the Business", 
        description: "Initiatives impacting the entire organization.",
        icon: GlobeIcon, 
        path: '#' 
    },
];

const featuredVideos = [
    {
        id: 1,
        src: "https://www.youtube.com/embed/mMNCQyNKgGM?si=2daFDkepAcik6K-1",
        title: "Modus Enterprise Transformation Introduction",
        description: "A quick guide on how to leverage the new portal for all your project communications and stakeholder engagement needs."
    },
    {
        id: 2,
        src: "https://www.youtube.com/embed/RzgKR8ayg0Q?si=ukZynczR1kRnxvcG",
        title: "Modus: Organisational Change Management Hub",
        description: "A look into the continuous evolution and heritage of the Williams Racing team, showcasing our commitment to performance."
    }
];


const OCMEngagementHubPage: React.FC = () => {
    const engagementHubBotSystemInstruction = "You are the OCM Engagement Hub AI Assistant for Modus. Your role is to help users with questions about stakeholder engagement, change management, communication strategies, and navigating the Engagement Hub. You can also provide information on key initiatives and news. Keep your responses helpful and focused on organizational change management.";
    const engagementHubBotInitialMessage = "Welcome to the OCM Engagement Hub. How can I assist you with your change management and engagement questions today?";

    return (
    <div className="animate-fade-in">
        <EngagementHubHeader
            title="OCM Change Engagement Hub"
            subtitle="Your central point for stakeholder engagement, communication, and managing the human side of change."
            breadcrumbs={[{ label: 'Home' }]}
        />
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            {/* Quick Actions */}
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6 mb-12">
                {quickActions.map((action) => (
                    <a href={action.path} key={action.title} className="bg-[#005859]/70 p-6 rounded-lg shadow-lg flex flex-col items-center justify-center text-center transition-all duration-300 hover:shadow-[#91CB7E]/20 hover:ring-1 hover:ring-[#91CB7E] transform hover:-translate-y-1">
                        <action.icon className="w-10 h-10 text-[#91CB7E] mb-4" />
                        <h3 className="font-semibold text-[#F2F1E6]">{action.title}</h3>
                    </a>
                ))}
            </div>

            {/* Main Content Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Left Column */}
                <div className="lg:col-span-2 space-y-8">
                    {/* Featured Videos */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        {featuredVideos.map((video) => (
                            <div key={video.id} className="bg-[#005859]/70 p-4 rounded-lg shadow-lg flex flex-col">
                                <div className="relative aspect-video bg-black rounded-md overflow-hidden group">
                                    <iframe
                                        src={video.src}
                                        title={video.title}
                                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                                        allowFullScreen
                                        className="w-full h-full"
                                    ></iframe>
                                </div>
                                <div className="p-4 flex-grow flex flex-col">
                                    <h3 className="text-xl font-bold text-[#F2F1E6] mb-2">{video.title}</h3>
                                    <p className="text-[#E0E9CE] text-sm">{video.description}</p>
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* Key Initiatives */}
                    <div>
                        <h2 className="text-2xl font-bold text-[#91CB7E] mb-4">Key Initiatives</h2>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            {keyInitiatives.map((card, index) => (
                                <a href={card.path} key={index} className="bg-[#005859]/70 p-6 rounded-lg shadow-lg flex items-center justify-between transition-all duration-300 hover:shadow-[#91CB7E]/20 hover:ring-1 hover:ring-[#91CB7E] transform hover:-translate-y-1">
                                    <div>
                                        <h3 className="text-xl font-bold text-[#F2F1E6]">{card.title}</h3>
                                        <p className="text-[#E0E9CE] text-sm">{card.description}</p>
                                    </div>
                                    <card.icon className="w-10 h-10 text-[#91CB7E] flex-shrink-0 ml-4" />
                                </a>
                            ))}
                        </div>
                    </div>
                    
                    {/* Power BI Dashboard */}
                    <div className="bg-[#005859]/70 p-6 rounded-lg shadow-lg">
                        <h2 className="text-2xl font-bold text-[#91CB7E] mb-4">Live OCM Dashboard</h2>
                        <div className="h-[70vh] bg-black rounded-md border border-slate-700">
                            <iframe title="Live OCM Dashboard" src="https://app.powerbi.com/view?r=eyJrIjoiMWJiM2ZlZDEtZmY3YS00MTI0LWI2NTQtOTczZDAyOTllNjk1IiwidCI6IjFiZTNhNTYzLTcyMDctNDg3YS1hMWJmLTRjNjllM2U0OTMwZSJ9" frameBorder="0" allowFullScreen={true} className="w-full h-full rounded-md"></iframe>
                        </div>
                    </div>
                </div>

                {/* Right Column */}
                <div className="lg:col-span-1 space-y-8">
                    {/* OCM Engagement Hub Bot */}
                    <div className="bg-[#005859]/70 p-4 rounded-lg shadow-lg">
                        <ChatBot 
                            theme="dark"
                            title="OCM Engagement Hub Bot"
                            HeaderIcon={UsersIcon}
                            systemInstruction={engagementHubBotSystemInstruction}
                            initialMessage={engagementHubBotInitialMessage}
                            height="h-[450px]"
                        />
                    </div>

                    {/* News */}
                    <div className="bg-[#005859]/70 p-6 rounded-lg shadow-lg">
                        <div className="flex items-center mb-4">
                            <NewspaperIcon className="w-7 h-7 text-[#91CB7E] mr-3" />
                            <h2 className="text-xl font-bold text-[#F2F1E6]">Latest News</h2>
                        </div>
                        <div className="space-y-4">
                            {newsItems.map((item, index) => (
                                <a href="#" key={index} className="block group p-2 -m-2 rounded-lg hover:bg-[#003a3d]/50 transition-colors">
                                    <div className="flex items-start space-x-4">
                                        <img src={item.image} alt={item.title} className="w-20 h-20 object-cover rounded-md flex-shrink-0" />
                                        <div>
                                            <h3 className="font-semibold text-[#E0E9CE] group-hover:text-[#91CB7E] transition-colors">{item.title}</h3>
                                            <p className="text-sm text-slate-400 line-clamp-2">{item.content}</p>
                                        </div>
                                    </div>
                                </a>
                            ))}
                        </div>
                    </div>
                    
                    {/* Poll */}
                    <div className="bg-[#005859]/70 p-6 rounded-lg shadow-lg">
                        <div className="flex items-center mb-4">
                            <UsersIcon className="w-7 h-7 text-[#91CB7E] mr-3" />
                            <h2 className="text-xl font-bold text-[#F2F1E6]">Pulse Poll</h2>
                        </div>
                        <p className="text-[#E0E9CE] mb-4">Have you been communicated on the change initiative?</p>
                        <form className="space-y-3">
                            {['Yes', 'No', 'Maybe'].map(option => (
                                <label key={option} className="flex items-center p-3 bg-[#003a3d]/50 rounded-md cursor-pointer hover:bg-[#003a3d] transition-colors has-[:checked]:bg-[#91CB7E]/20 has-[:checked]:ring-2 has-[:checked]:ring-[#91CB7E]">
                                    <input type="radio" name="poll" className="h-4 w-4 text-[#91CB7E] bg-slate-700 border-slate-500 focus:ring-[#91CB7E]" />
                                    <span className="ml-3 text-[#F2F1E6]">{option}</span>
                                </label>
                            ))}
                            <button type="submit" className="w-full bg-[#91CB7E] text-[#003a3d] font-bold py-3 mt-4 rounded-md hover:bg-opacity-80 transition-colors">Submit</button>
                        </form>
                    </div>

                    {/* Info Cards */}
                    {rightColumnCards.map((card, index) => (
                        <a href={card.path} key={index} className="bg-[#005859]/70 p-6 rounded-lg shadow-lg flex items-center justify-between transition-all duration-300 hover:shadow-[#91CB7E]/20 hover:ring-1 hover:ring-[#91CB7E] transform hover:-translate-y-1">
                            <div>
                                <h3 className="text-xl font-bold text-[#F2F1E6]">{card.title}</h3>
                                <p className="text-[#E0E9CE] text-sm">{card.description}</p>
                            </div>
                            <card.icon className="w-10 h-10 text-[#91CB7E] flex-shrink-0 ml-4" />
                        </a>
                    ))}
                </div>
            </div>
        </div>
    </div>
    );
};

export default OCMEngagementHubPage;