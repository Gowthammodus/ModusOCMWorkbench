
import React, { FC } from 'react';

type StatusType = 'Not Started' | 'In Progress' | 'Completed' | 'Not Required';

interface AssetStatusDropdownProps {
    status: StatusType;
    onChange: (newStatus: StatusType) => void;
    onClick?: (e: React.MouseEvent) => void;
    ringOffsetClass?: string;
}

const AssetStatusDropdown: FC<AssetStatusDropdownProps> = ({ status, onChange, onClick, ringOffsetClass = 'focus:ring-offset-slate-800' }) => {
    const statusStyles: { [key in StatusType]: string } = {
        'Not Started': 'bg-sky-500 text-white border-sky-400',
        'In Progress': 'bg-amber-500 text-white border-amber-400',
        'Completed': 'bg-green-500 text-white border-green-400',
        'Not Required': 'bg-slate-600 text-slate-200 border-slate-500',
    };

    const handleClick = (e: React.MouseEvent) => {
        if (onClick) {
            onClick(e);
        }
        e.stopPropagation();
    };
    
    const handleChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
        e.stopPropagation();
        onChange(e.target.value as StatusType);
    };

    return (
        <div className="relative flex-shrink-0">
            <select
                value={status}
                onClick={handleClick}
                onChange={handleChange}
                className={`text-xs font-semibold appearance-none rounded-md py-1 pl-2.5 pr-7 border focus:outline-none focus:ring-2 ${ringOffsetClass} focus:ring-[#91CB7E] transition-colors ${statusStyles[status]}`}
            >
                <option value="Not Started">Not Started</option>
                <option value="In Progress">In Progress</option>
                <option value="Completed">Completed</option>
                <option value="Not Required">Not Required</option>
            </select>
            <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-1.5 text-inherit">
                 <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 9l4-4 4 4m0 6l-4 4-4-4" />
                </svg>
            </div>
        </div>
    );
};

export default AssetStatusDropdown;
