import React, { useState, useMemo } from 'react';
import EngagementHubHeader from '../components/EngagementHubHeader';
import { RoutePath } from '../constants';
import { articles, filterCategories } from '../data/articlesData';
import { ChevronDownIcon, ChevronUpIcon, PlusIcon } from '../components/Icons';
import { Article, FilterCategory } from '../types';

const Accordion: React.FC<{
    category: FilterCategory;
    isOpen: boolean;
    onToggle: () => void;
    activeFilters: Set<string>;
    onFilterChange: (itemId: string) => void;
}> = ({ category, isOpen, onToggle, activeFilters, onFilterChange }) => {
    return (
        <div className="border-b border-slate-700">
            <button
                onClick={onToggle}
                className="w-full flex justify-between items-center p-4 text-left hover:bg-slate-700/30 transition-colors"
                aria-expanded={isOpen}
            >
                <span className="font-bold text-[#F2F1E6]">{category.title}</span>
                {isOpen ? (
                    <ChevronUpIcon className="w-5 h-5 text-slate-400" />
                ) : (
                    <ChevronDownIcon className="w-5 h-5 text-slate-400" />
                )}
            </button>
            {isOpen && (
                <div className="p-4 pt-0">
                    <ul className="space-y-2 max-h-60 overflow-y-auto pr-2">
                        {category.items.map(item => (
                            <li key={item.id}>
                                <label className="flex items-center space-x-3 cursor-pointer group">
                                    <input
                                        type="checkbox"
                                        checked={activeFilters.has(item.id)}
                                        onChange={() => onFilterChange(item.id)}
                                        className="h-4 w-4 rounded bg-slate-600 border-slate-500 text-[#91CB7E] focus:ring-[#91CB7E]/50"
                                    />
                                    <span className="text-sm text-[#E0E9CE] group-hover:text-white transition-colors">{item.name}</span>
                                </label>
                            </li>
                        ))}
                    </ul>
                </div>
            )}
        </div>
    );
};

const ArticleCard: React.FC<{ article: Article }> = ({ article }) => (
    <div className="bg-slate-800/50 rounded-lg shadow-lg overflow-hidden flex flex-col sm:flex-row items-stretch transition-all duration-300 hover:shadow-[#91CB7E]/20 hover:ring-1 hover:ring-slate-700">
        <div className="sm:w-1/3 flex-shrink-0">
            <img src={article.imageUrl} alt={article.title} className="w-full h-48 sm:h-full object-cover" />
        </div>
        <div className="p-6 flex flex-col justify-center">
            <h3 className="text-xl font-bold text-[#F2F1E6] mb-2">{article.title}</h3>
            <p className="text-[#E0E9CE] text-sm leading-relaxed">{article.description}</p>
        </div>
    </div>
);

const ArticlesPage: React.FC = () => {
    const [openAccordion, setOpenAccordion] = useState<string | null>(filterCategories[0].id);
    const [activeFilters, setActiveFilters] = useState<Record<string, Set<string>>>({
        programmes: new Set(),
        pillars: new Set(),
        divisions: new Set(),
    });

    const breadcrumbs = [
        { label: 'Engagement Hub', path: RoutePath.OCM_CONFIG },
        { label: 'News & Insights' },
        { label: 'Articles' },
    ];

    const handleToggleAccordion = (id: string) => {
        setOpenAccordion(prev => (prev === id ? null : id));
    };

    const handleFilterChange = (categoryId: string, itemId: string) => {
        setActiveFilters(prev => {
            const newCategoryFilters = new Set(prev[categoryId]);
            if (newCategoryFilters.has(itemId)) {
                newCategoryFilters.delete(itemId);
            } else {
                newCategoryFilters.add(itemId);
            }
            return { ...prev, [categoryId]: newCategoryFilters };
        });
    };

    const handleClearFilters = () => {
        setActiveFilters({ programmes: new Set(), pillars: new Set(), divisions: new Set() });
    };

    const totalActiveFilters = Object.values(activeFilters).reduce((sum, set) => sum + set.size, 0);

    const filteredArticles = useMemo(() => {
        if (totalActiveFilters === 0) {
            return articles;
        }

        return articles.filter(article => {
            return (
                Array.from(activeFilters.programmes).some(filter => article.tags.programmes.includes(filter)) ||
                Array.from(activeFilters.pillars).some(filter => article.tags.pillars.includes(filter)) ||
                Array.from(activeFilters.divisions).some(filter => article.tags.divisions.includes(filter))
            );
        });
    }, [articles, activeFilters, totalActiveFilters]);


    return (
        <div className="animate-fade-in">
            <EngagementHubHeader
                title="News & Insights"
                subtitle="Explore the latest articles, updates, and stories from across the team."
                breadcrumbs={breadcrumbs}
            />
            <div className="container mx-auto px-4 sm:px-6 lg:px-8 pb-12">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                    {/* Left Sidebar - Filters */}
                    <aside className="lg:col-span-4 xl:col-span-3">
                        <div className="bg-slate-800/70 rounded-lg shadow-lg ring-1 ring-slate-700/50 sticky top-20">
                            <div className="p-4 border-b border-slate-700">
                                <h2 className="text-lg font-semibold text-white">Filter by:</h2>
                            </div>
                            <div>
                                {filterCategories.map(category => (
                                    <Accordion
                                        key={category.id}
                                        category={category}
                                        isOpen={openAccordion === category.id}
                                        onToggle={() => handleToggleAccordion(category.id)}
                                        activeFilters={activeFilters[category.id]}
                                        onFilterChange={(itemId) => handleFilterChange(category.id, itemId)}
                                    />
                                ))}
                            </div>
                            <div className="p-4">
                                <button
                                    onClick={handleClearFilters}
                                    className="w-full bg-slate-700 hover:bg-slate-600 text-white font-semibold py-2 px-4 rounded-md transition-colors duration-200"
                                >
                                    Show All
                                </button>
                            </div>
                        </div>
                    </aside>

                    {/* Main Content - Articles */}
                    <main className="lg:col-span-8 xl:col-span-9">
                        <div className="bg-[#91CB7E] text-[#003a3d] p-4 rounded-lg flex items-center shadow-lg mb-8">
                            <h1 className="text-2xl font-bold">Latest News & Insights</h1>
                        </div>
                        <div className="space-y-8">
                           {filteredArticles.length > 0 ? (
                                filteredArticles.map(article => <ArticleCard key={article.id} article={article} />)
                           ) : (
                                <div className="text-center py-20 px-6 bg-slate-800/50 rounded-lg">
                                    <h3 className="text-xl font-semibold text-[#F2F1E6]">No articles match your filters.</h3>
                                    <p className="text-slate-400 mt-2">Try removing some filters to see more results.</p>
                                    <button onClick={handleClearFilters} className="mt-6 bg-[#91CB7E] hover:bg-opacity-80 text-[#003a3d] font-semibold py-2 px-5 rounded-md transition-colors">
                                        Clear Filters
                                    </button>
                                </div>
                           )}
                        </div>
                    </main>
                </div>
            </div>
        </div>
    );
};


export default ArticlesPage;