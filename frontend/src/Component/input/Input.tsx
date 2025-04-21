
import React from 'react';

interface InputProps {
    labelText: string;
    placeholderText?: string;
    onChange: (value: string) => void;
    type?: string;
    value: string | number;
    inputId: string;
    className?: string;
    name?: string;
    min?: number;
    pattern?: string;
    required?: boolean;
    supportiveText?: string;
}

const Input: React.FC<InputProps> = ({
    labelText,
    placeholderText = '',
    onChange,
    type = 'text',
    value,
    inputId,
    className = '',
    name,
    min,
    pattern,
    required,
    supportiveText,
}) => {
    return (
        <div className={`grid gap-1 ${className}`}>
            <label htmlFor={inputId} className={`font-inter text-gray-600 text-sm ${className}`}>
                {labelText}
            </label>
            <input
                type={type}
                placeholder={placeholderText}
                onChange={(e) => onChange(e.target.value)}
                value={value}
                id={inputId}
                name={name}
                min={min}
                pattern={pattern}
                required={required}
                className={`border border-gray-300 bg-white rounded-lg px-4 py-3 m-1 text-sm placeholder-gray-400 focus:outline-none focus:ring focus:ring-blue-300  ${className}`}
            />
            {/* <IoMdEye className="" /> */}
            {supportiveText && (
                <span className={`text-gray-600 text-sm ${className}`}>{supportiveText}</span>
            )}
        </div>
    );
};

export default Input;
