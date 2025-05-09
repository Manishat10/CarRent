import React, { useState, useRef, useEffect } from "react";

interface Option {
    value: string;
    label: string;
}

interface DropdownProps {
    name: string;
    id: string;
    value: string;
    onChange: (e: React.ChangeEvent<HTMLSelectElement> | { target: { name: string; value: string } }) => void;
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
    const [isOpen, setIsOpen] = useState(false);
    const [hoveredOption, setHoveredOption] = useState<string | null>(null);
    const dropdownRef = useRef<HTMLDivElement>(null);

    // Get the selected option label
    const selectedOption = options.find(option => option.value === value);
    const displayValue = selectedOption ? selectedOption.label : placeholder || "";

    // Close dropdown when clicking outside
    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
                setIsOpen(false);
            }
        };

        document.addEventListener("mousedown", handleClickOutside);
        return () => {
            document.removeEventListener("mousedown", handleClickOutside);
        };
    }, []);

    const handleOptionClick = (optionValue: string) => {
        // Create a synthetic event object similar to what onChange expects
        const syntheticEvent = {
            target: {
                name,
                value: optionValue
            }
        };

        onChange(syntheticEvent);
        setIsOpen(false);
    };

    return (
        <div>
            <label htmlFor={id} className="block text-sm text-gray-600 mb-1">{label}</label>
            <div className="relative" ref={dropdownRef}>
                <div
                    className="p-3 border border-gray-300 rounded-md w-full flex justify-between items-center cursor-pointer"
                    onClick={() => setIsOpen(!isOpen)}
                >
                    <span>{displayValue}</span>
                    <svg className={`w-4 h-4 text-gray-700 transition-transform ${isOpen ? "transform rotate-180" : ""}`}
                        fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path>
                    </svg>
                </div>

                {isOpen && (
                    <div className="absolute z-10 mt-1 w-full rounded-md shadow-2xl bg-[#FFFBF3] border border-gray-200">
                        <div className="py-4 px-4 rounded-[3px]">
                            {placeholder && (
                                <div
                                    key="placeholder"
                                    className={`px-4 py-1 cursor-pointer rounded-[3px] ${
                                        hoveredOption ?
                                            (hoveredOption === "placeholder" ? "bg-black text-white" : "") :
                                            "bg-black text-white"
                                    }`}
                                    onClick={() => handleOptionClick("")}
                                    onMouseEnter={() => setHoveredOption("placeholder")}
                                    onMouseLeave={() => setHoveredOption(null)}
                                >
                                    {placeholder}
                                </div>
                            )}
                            {options.map((option) => (
                                <div
                                    key={option.value}
                                    className={`px-4 py-1 cursor-pointer rounded-[3px] ${
                                        hoveredOption === option.value ? "bg-black text-white" : ""
                                    }`}
                                    onClick={() => handleOptionClick(option.value)}
                                    onMouseEnter={() => setHoveredOption(option.value)}
                                    onMouseLeave={() => setHoveredOption(null)}
                                >
                                    {option.label}
                                </div>
                            ))}
                        </div>
                    </div>
                )}

                {/* Hidden select for form submission if needed */}
                <select
                    name={name}
                    id={id}
                    value={value}
                    onChange={onChange}
                    className="hidden"
                >
                    {placeholder && <option value="">{placeholder}</option>}
                    {options.map((option) => (
                        <option key={option.value} value={option.value}>
                            {option.label}
                        </option>
                    ))}
                </select>
            </div>
        </div>
    );
};

export default DropdownComponent;