import React, { useState } from "react";
import upload from "../../../assets/upload.png";
import { FiFileText } from "react-icons/fi";
import { RxCross2 } from "react-icons/rx";
import { useAlert } from "../../../hooks/useCustomAlert";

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
    const { showAlert, AlertComponent, hideAlert } = useAlert();

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const selected = e.target.files?.[0] || null;
        setFile(selected);
        onChange(selected);
    };

    const handleRemove = () => {
        showAlert(
            <div className="flex flex-col items-center gap-6 text-center p-6">
                <h1 className="text-2xl font-bold">Delete document?</h1>
                <p className="text-gray-700">
          You are about to delete the document. Are you sure you want to
          proceed?
                </p>
                <div className="flex justify-center gap-4 w-full mt-4">
                    <button
                        className="flex-1 py-2 border border-black rounded-lg text-black hover:bg-black hover:text-white transition"
                        onClick={() => {
                            setFile(null);
                            onChange(null);
                            hideAlert();
                        }}
                    >
            Delete
                    </button>
                    <button
                        className="flex-1 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition"
                        onClick={hideAlert}
                    >
            Cancel
                    </button>
                </div>
            </div>
        );
    };

    return (
        <div className={`p-3 pb-3 md:w-1/2 w-full ${className}`}>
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
                        <AlertComponent />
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
                    <p className="md:text-sm text-xs">Click to upload or drag and drop</p>
                </label>
            )}

            {errors && <p className="text-red-500 text-xs mt-1">{errors}</p>}
        </div>
    );
};

export default UploadInput;
