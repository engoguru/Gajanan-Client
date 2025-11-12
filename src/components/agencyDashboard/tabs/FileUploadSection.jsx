// FileUploadSection.js
import React, { useRef } from "react";
import { UploadIcon, XIcon } from "lucide-react"; // Install lucide-react or swap for SVG

export default function FileUploadSection({
  label,
  file,
  setFile,
  accept,
  buttonText = "Upload",
}) {
  const fileInputRef = useRef();

  const handleFileChange = (e) => {
    const selectedFile = e.target.files?.[0] || null;
    setFile(selectedFile ? [selectedFile] : []);
  };

  const handleRemove = () => {
    setFile([]);
    fileInputRef.current.value = "";
  };

  return (
    <div className="flex flex-col mb-6">
      <label className="mb-2 text-base font-medium text-gray-700">{label}</label>
      <div className="flex items-center gap-4">
        <button
          type="button"
          onClick={() => fileInputRef.current.click()}
          className="flex items-center gap-2 px-4 py-2 rounded-2xl bg-blue-600 text-white shadow hover:bg-blue-700 transition"
        >
          <UploadIcon className="w-4 h-4" />
          {buttonText}
        </button>
        <input
          type="file"
          ref={fileInputRef}
          accept={accept}
          className="hidden"
          onChange={handleFileChange}
        />
        {file?.[0] && (
          <div className="flex items-center gap-2 bg-gray-100 px-3 py-1 rounded-xl text-sm">
            <span>{file[0].name}</span>
            <button
              type="button"
              onClick={handleRemove}
              className="hover:text-red-500"
              title="Remove"
            >
              <XIcon className="w-4 h-4" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
