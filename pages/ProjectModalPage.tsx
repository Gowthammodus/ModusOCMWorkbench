import React, { useContext, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { DataContext } from '../contexts/DataContext';
import ProjectWorkbenchModal from '../components/workbench-modal/ProjectWorkbenchModal';
import { ProjectDetailsData, WorkbenchModalTabName } from '../types';

const ProjectModalPage: React.FC = () => {
    const { projectId, tab } = useParams<{ projectId: string; tab: string }>();
    const { projectDataMap } = useContext(DataContext);
    const navigate = useNavigate();

    const projectData: ProjectDetailsData | undefined = projectId ? projectDataMap[projectId] : undefined;

    // A type guard to check if the tab string is a valid WorkbenchModalTabName
    const isValidTab = (tabName: string): tabName is WorkbenchModalTabName => {
        const validTabs: WorkbenchModalTabName[] = ['Home', 'Change Assets', 'Reports', 'Documents', 'Raid', 'Lessons Learned', 'Status', 'Budget', 'Resources'];
        return validTabs.includes(tabName as WorkbenchModalTabName);
    };
    
    const tabMapping: { [key: string]: WorkbenchModalTabName } = {
        'Home': 'Home',
        'ChangeAssets': 'Change Assets',
        'Reports': 'Reports',
        'Documents': 'Documents',
        'Raid': 'Raid',
        'LessonsLearned': 'Lessons Learned',
        'Status': 'Status',
        'Budget': 'Budget',
        'Resources': 'Resources',
    };

    const initialTab: WorkbenchModalTabName = tab && tabMapping[tab] && isValidTab(tabMapping[tab]) ? tabMapping[tab] : 'Home';

    useEffect(() => {
        if (!projectData) {
            console.warn(`Project with ID "${projectId}" not found. Redirecting.`);
            navigate('/aero-project-workbench', { replace: true });
        }
    }, [projectData, projectId, navigate]);

    const handleClose = () => {
        if(projectId) {
            navigate(`/project/${projectId}`); // Go back to the hub page
        } else {
            navigate('/aero-project-workbench'); // Fallback
        }
    };

    if (!projectData) {
        return null; // Redirecting...
    }

    return (
        // The modal is rendered within the main layout, which has a dark background.
        // The modal itself controls its appearance.
        <ProjectWorkbenchModal
            isOpen={true}
            onClose={handleClose}
            projectData={projectData}
            initialTab={initialTab}
        />
    );
};

export default ProjectModalPage;
