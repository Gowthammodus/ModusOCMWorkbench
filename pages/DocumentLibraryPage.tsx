import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import EngagementHubHeader from '../components/EngagementHubHeader';
import { RoutePath } from '../constants';
import { documentLibraryData } from '../data/documentLibraryData';
import { DocLibDepartment, DocLibCategory, DocLibFile } from '../types';
import { 
    DocumentIcon, 
    FolderIcon,
    ArrowLeftIcon,
    WordIcon, 
    PowerpointIcon,
    DocumentDuplicateIcon
} from '../components/Icons';

const getFileIcon = (type: DocLibFile['type']) => {
    switch (type) {
        case 'word': return <WordIcon className="w-6 h-6 text-blue-400 flex-shrink-0" />;
        case 'powerpoint': return <PowerpointIcon className="w-6 h-6 text-orange-400 flex-shrink-0" />;
        case 'pdf': return <DocumentIcon className="w-6 h-6 text-red-400 flex-shrink-0" />;
        case 'folder': return <FolderIcon className="w-6 h-6 text-[#d8a95f] flex-shrink-0" />;
        default: return <DocumentDuplicateIcon className="w-6 h-6 text-slate-400 flex-shrink-0" />;
    }
};

const FileBrowser: React.FC<{
    department: DocLibDepartment;
    category: DocLibCategory;
    onBack: () => void;
}> = ({ department, category, onBack }) => {
    return (
        <div className="animate-fade-in">
            <button onClick={onBack} className="flex items-center text-sm text-[#91CB7E] hover:text-opacity-80 mb-4 p-2 -ml-2 rounded-md hover:bg-slate-700/50 transition-colors">
                <ArrowLeftIcon className="w-4 h-4 mr-2" />
                Back to Categories
            </button>
            <div className="bg-[#005859]/50 p-6 rounded-lg ring-1 ring-slate-700">
                <div className="flex items-center mb-6">
                    <category.icon className="w-8 h-8 text-[#91CB7E] mr-4"/>
                    <h2 className="text-2xl font-bold text-[#F2F1E6]">{category.name}</h2>
                </div>
                
                <div className="overflow-x-auto">
                    <table className="w-full text-sm text-left">
                        <thead className="text-xs text-slate-400 uppercase bg-slate-700/50">
                            <tr>
                                <th scope="col" className="p-4 w-12"><span className="sr-only">Icon</span></th>
                                <th scope="col" className="p-4 font-medium">Name</th>
                                <th scope="col" className="p-4 font-medium">Last Modified</th>
                                <th scope="col" className="p-4 font-medium">File Size</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-700/50">
                            {category.files.length === 0 && (
                                <tr>
                                    <td colSpan={4} className="text-center py-12 text-slate-400">
                                        No files in this category for {department.name}.
                                    </td>
                                </tr>
                            )}
                            {category.files.map(file => (
                                <tr key={file.id} className="hover:bg-slate-800/30">
                                    <td className="p-4">{getFileIcon(file.type)}</td>
                                    <td className="p-4 font-medium text-[#F2F1E6]">
                                        <a href="#" className="hover:text-[#91CB7E] hover:underline">{file.name}</a>
                                    </td>
                                    <td className="p-4 text-slate-400">{file.lastModified}</td>
                                    <td className="p-4 text-slate-400">{file.size}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

const CategorySelector: React.FC<{
    department: DocLibDepartment;
    onSelectCategory: (id: DocLibCategory['id']) => void;
}> = ({ department, onSelectCategory }) => {
    return (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8 animate-fade-in">
            {department.categories.map(card => (
                <button 
                    onClick={() => onSelectCategory(card.id)}
                    key={card.name} 
                    className="bg-[#91CB7E] rounded-lg shadow-xl p-6 flex flex-col items-center justify-center text-[#003a3d] text-center transition-all duration-300 transform hover:scale-105 hover:shadow-2xl hover:brightness-110"
                >
                    <div className="bg-black/10 p-5 rounded-full mb-5">
                        <card.icon className="w-12 h-12" />
                    </div>
                    <h3 className="text-xl font-bold">{card.name}</h3>
                </button>
            ))}
        </div>
    );
};


const DocumentLibraryPage: React.FC = () => {
    const defaultDept = documentLibraryData.find(d => d.id === 'manufacturing') || documentLibraryData[0];
    const [selectedDepartment, setSelectedDepartment] = useState<DocLibDepartment>(defaultDept);
    const [selectedCategoryId, setSelectedCategoryId] = useState<DocLibCategory['id'] | null>(null);

    const breadcrumbs = [
        { label: 'Engagement Hub', path: RoutePath.OCM_CONFIG },
        { label: 'Portfolio & Programmes' },
        { label: 'Document Library' }
    ];

    const handleSelectDepartment = (department: DocLibDepartment) => {
        setSelectedDepartment(department);
        setSelectedCategoryId(null); // Reset category when department changes
    };

    const selectedCategory = selectedDepartment.categories.find(c => c.id === selectedCategoryId);

    return (
        <div className="animate-fade-in">
            <EngagementHubHeader
                title="Document Library"
                subtitle="Central repository for departmental documents, templates, and resources."
                breadcrumbs={breadcrumbs}
            />
            <div className="container mx-auto px-4 sm:px-6 lg:px-8 pb-12">
                
                <div className="bg-[#005859] text-white p-4 rounded-lg flex items-center shadow-lg mb-8">
                    <DocumentIcon className="w-8 h-8 mr-4" />
                    <h1 className="text-2xl font-bold">Document Library - {selectedDepartment.name}</h1>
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
                                            <button
                                              onClick={() => handleSelectDepartment(item)}
                                              className={`w-full flex items-center p-3 my-1 rounded-md transition-all duration-200 text-white transform hover:translate-x-1 ${baseColor} ${isActive ? 'ring-2 ring-[#91CB7E] shadow-lg' : 'shadow-md'}`}
                                            >
                                                <item.icon className="w-6 h-6 mr-4 flex-shrink-0" />
                                                <span className="font-semibold">{item.name}</span>
                                            </button>
                                        </li>
                                    )
                                })}
                            </ul>
                        </div>
                    </aside>

                    {/* Main Content */}
                    <main className="lg:col-span-8 xl:col-span-9">
                        {selectedCategory ? (
                             <FileBrowser
                                department={selectedDepartment}
                                category={selectedCategory}
                                onBack={() => setSelectedCategoryId(null)}
                            />
                        ) : (
                            <CategorySelector 
                                department={selectedDepartment} 
                                onSelectCategory={setSelectedCategoryId}
                            />
                        )}
                    </main>
                </div>
            </div>
        </div>
    );
};

export default DocumentLibraryPage;