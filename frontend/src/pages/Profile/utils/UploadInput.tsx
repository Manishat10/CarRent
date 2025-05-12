import React, { useState } from "react";
import upload from "../../../assets/upload.png";
import { FiFileText } from "react-icons/fi";
import { RxCross2 } from "react-icons/rx";

interface InputProps {
  labelText: string;
  onChange: (file: File | null) => void;
  inputId: string;
  className?: string;
  name?: string;
  required?: boolean;
  errors?: string;
}

const UploadInput: React.FC<InputProps> = ({
    labelText,
    onChange,
    inputId,
    className,
    name,
    required,
    errors,
}) => {
    const [file, setFile] = useState<File | null>(null);

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const selected = e.target.files?.[0] || null;
        setFile(selected);
        onChange(selected);
    };

    const handleRemove = () => {
        setFile(null);
        onChange(null);
    };

    return (
        <div className={`p-3 pb-3 w-1/2 ${className}`}>
            <label
                htmlFor={inputId}
                className="block font-inter text-gray-600 text-xs mb-2"
            >
                {labelText}
            </label>

            {file ? (
                <div className="flex justify-between items-center border p-6 rounded shadow-sm">
                    <div className="flex items-center gap-2">
                        <FiFileText className="text-xl text-gray-600" />
                        <div>
                            <div className="text-sm font-medium">{file.name}</div>
                            <div className="text-xs text-gray-500">
                                {Math.round(file.size / 1024)} KB
                            </div>
                        </div>
                    </div>
                    <button
                        onClick={handleRemove}
                        type="button"
                        className="text-gray-500 hover:text-black"
                    >
                        <RxCross2 className="text-xl" />
                    </button>
                </div>
            ) : (
                <label className="block cursor-pointer border border-gray-300 rounded-md p-4 text-center hover:bg-gray-50 transition">
                    <input
                        id={inputId}
                        name={name}
                        type="file"
                        className="hidden"
                        onChange={handleFileChange}
                        required={required}
                    />
                    <img src={upload} alt="upload" className="w-6 mx-auto mb-2" />
                    <p className="text-sm">Click to upload or drag and drop</p>
                </label>
            )}

            {errors && <p className="text-red-500 text-xs mt-1">{errors}</p>}
        </div>
    );
};

export default UploadInput;
