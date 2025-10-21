import { useState } from "react";

export default function DocumentUpload() {
    const [fileName, setFileName] = useState<string | null>(null);
    const [uploadProgress, setUploadProgress] = useState(0);
    const [isUploading, setIsUploading] = useState(false);

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if(file) {
            setFileName(file.name);
            setIsUploading(true);
            setUploadProgress(0);
        }

        const interval = setInterval(() => {
            setUploadProgress((prev) => {
                if (prev >= 100) {
                    clearInterval(interval);
                    setIsUploading(false);
                    return 100;
                }
                return prev + 10;
            })
        }, 200);
    }

  return (
    <div className={`w-full 
        ${!fileName && !isUploading ?
            "h-60 border-4 border-dashed border-gray-300 rounded-xl text-center mt-4 relative"
            : "h-20 shadow rounded-lg "
        }`}
    >
        {!fileName && !isUploading && (
            <div className="flex flex-col items-center gap-4 absolute top-1/2 left-1/2 -translate-x-1/2 transform -translate-y-1/2 ">
                <img src="images/Upload-Icon.png" alt="Upload Icon" className="h-10 w-10" />
                <p className="text-gray-500 mb-2 text-center ">Clique aqui ou arraste e solte o documento</p>
            </div>
        )}

        {isUploading && fileName && (
            <div className="flex flex-col justify-center h-full px-6 gap-3">
                <p className="text-gray-700 font-medium">{fileName}</p>
                <div className="w-full bg-gray-200 rounded-full h-3 overflow-hidden">
                    <div
                    className="bg-black h-3 transition-all duration-300"
                    style={{ width: `${uploadProgress}%` }}
                    ></div>
                </div>
            </div>
        )}

        {!isUploading && fileName && uploadProgress === 100 && (
            <div className="flex items-center justify-center h-full px-4">
                <p className="text-gray-700 font-medium truncate">{fileName}</p>
            </div>
        )}

        {!isUploading && !fileName && (
            <input 
                type="file"
                onChange={handleFileChange}
                className="opacity-0 h-full w-full bg-black cursor-pointer" 
                id="fileInput"
            />
        )}

    </div>
  );
}