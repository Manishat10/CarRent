import React, { ReactNode } from "react";

interface InputProps {
    labelText: string;
    placeholderText?: string;
    onChange: (value: string) => void;
    type?: string;
    value: string | number;
    inputId: string;
    className?: string;
    onFocus?: (e: React.FocusEvent<HTMLInputElement>) => void;
    onBlur?: (e: React.FocusEvent<HTMLInputElement>) => void;
    name?: string;
    min?: number;
    minLength?: number;
    pattern?: string;
    required?: boolean;
    supportiveText?: string | ReactNode;
    icon?: ReactNode;
    errors?: string;
    boxStyle?: string;
}


const Input: React.FC<InputProps> = ({
    labelText,
    placeholderText = "",
    onChange,
    type = "text",
    value,
    inputId,
    className = "",
    onFocus,
    onBlur,
    name,
    min,
    minLength,
    pattern,
    required,
    supportiveText,
    icon,
    errors,
    boxStyle
}) => {
    return (
        <div className={`grid gap-1 ${className}`}>
            <label
                htmlFor={inputId}
                className={`font-inter text-gray-600 text-xs ${className}`}
            >
                {labelText}
            </label>
            <div className="relative">
                <input
                    type={type}
                    placeholder={placeholderText}
                    onChange={(e) => onChange(e.target.value)}
                    value={value}
                    id={inputId}
                    name={name}
                    onFocus={onFocus}
                    onBlur={onBlur}

                    min={min}
                    minLength={minLength}
                    pattern={pattern}
                    required={required}
                    className={`border gap-1 ${errors ? "border-red-500" : "border-gray-300"} focus:outline-none focus:border-black rounded-lg pl-3 pr-10 py-2 text-sm placeholder-gray-600 focus:ring w-full ${boxStyle}`}
                />

                {icon && (
                    <div
                        className={`absolute inset-y-0 right-3 flex items-center pointer-events-auto text-gray-600 ${className}`}
                    >
                        {icon}
                    </div>
                )}
            </div>
            {/* <span
                {icon && (
                    <div
                        className={`absolute inset-y-0 right-3 flex items-center pointer-events-auto text-gray-600 ${className}`}
                    >
                        {icon}
                    </div>
                )}
            </div>
            {/* <span
        className={`text-xs ${
          errors ? "text-red-500" : "text-gray-600"
        } ${className}`}
      >
        {errors ?? supportiveText ?? " "}
      </span> */}
            <span
                className={`text-xs ${errors ? "text-red-500" : "text-gray-600"} ${className} block min-h-[20px]`}
            >
                {errors || supportiveText || "\u00A0"}
            </span>
        </div>
    );
};

export default Input;
