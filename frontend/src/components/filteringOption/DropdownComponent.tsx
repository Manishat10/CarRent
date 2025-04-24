// DropdownComponent.tsx
import React, { ChangeEvent } from "react";

interface Option {
    value: string;
    label: string;
}

interface DropdownProps {
    name: string;
    id: string;
    value: string;
    onChange: (e: ChangeEvent<HTMLSelectElement>) => void;
    options: Option[];
    label: string;
    placeholder?: string;
}

const DropdownComponent: React.FC<DropdownProps> = ({
    name,
    id,
    value,
    onChange,
    options,
    label,
    placeholder
}) => {
    return (
        <div>
            <label htmlFor={id} className="block text-sm text-gray-600 mb-1">{label}</label>
            <div className="relative">
                <select
                    name={name}
                    id={id}
                    value={value}
                    onChange={onChange}
                    className="appearance-none p-3 border border-gray-300 rounded-md w-full pr-10 "
                >
                    {placeholder && <option value="">{placeholder}</option>}
                    {options.map((option) => (
                        <option key={option.value} value={option.value}>
                            {option.label}
                        </option>
                    ))}
                </select>
                <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-gray-700">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path>
                    </svg>
                </div>
            </div>
        </div>
    );
};

export default DropdownComponent;