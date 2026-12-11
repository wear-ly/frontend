import { useEffect, useRef, useState } from 'react';

type FileUploadProps = {
  mediaType: 'image' | 'video';
  accept: string;
  allowedTypes: string[];
  files: File[];
  onFilesChange: (files: File[]) => void;
  maxFiles: number;
  maxFileSize: number;
  title: string;
  description: string;
  buttonLabel: string;
};

export default function FileUpload({
  mediaType,
  accept,
  allowedTypes,
  files,
  onFilesChange,
  maxFiles,
  maxFileSize,
  title,
  description,
  buttonLabel,
}: FileUploadProps) {
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const [fileUrls, setFileUrls] = useState<string[]>([]);
  const [isDragging, setIsDragging] = useState(false);

  useEffect(() => {
    const urls = files.map((file) => URL.createObjectURL(file));

    setFileUrls(urls);
    return () => {
      urls.forEach((url) => URL.revokeObjectURL(url));
    };
  }, [files]);

  const handleDragOver = (event: React.DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = (event: React.DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    setIsDragging(false);
  };

  const handleDrop = (event: React.DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    setIsDragging(false);

    const droppedFiles = Array.from(event.dataTransfer.files);
    
    const validFiles = droppedFiles.filter(
      (file) => allowedTypes.includes(file.type) && file.size <= maxFileSize,
    );

    const availableSlots = maxFiles - files.length;
    const filesToAdd = validFiles.slice(0, availableSlots);

    onFilesChange([...files, ...filesToAdd]);
  }

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFiles = Array.from(event.target.files ?? []);

    event.target.value = '';

    const validFiles = selectedFiles.filter(
      (file) => allowedTypes.includes(file.type) && file.size <= maxFileSize,
    );

    const availableSlots = maxFiles - files.length;
    const filesToAdd = validFiles.slice(0, availableSlots);

    onFilesChange([...files, ...filesToAdd]);
  };

  return (
    <div
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
      className={`mt-[42px] p-5 border rounded-lg transition-colors
        ${isDragging ? 'border-dark' : 'border-gray'}`}
    >
      <div className="text-base font-normal leading-[1.2] text-dark">
        {title}
      </div>
      <p className="mt-5 mb-0 text-base font-normal leading-[1.2] text-gray">
        {description}
      </p>

      <input 
        ref={fileInputRef}
        type="file"
        accept={accept}
        multiple
        hidden
        onChange={handleFileChange} 
      />

      {files.length > 0 && (
        <div className="flex flex-wrap gap-4 mt-4 -mb-1">
          {files.map((file, index) => (
            <div 
              key={`${file.name}-${index}`}
              className="relative w-[102px] h-[102px] border border-gray rounded-sm overflow-hidden"
            >
              {fileUrls[index] && (
                <>
                  {mediaType === 'image' ? (
                    <img
                      src={fileUrls[index]}
                      alt={file.name}
                      className="h-full w-full object-cover"
                    />                  
                  ) : (
                    <video  
                      src={fileUrls[index]}
                      className="h-full w-full object-cover"
                    />
                  )}

                  <button 
                    type="button"
                    onClick={() => {
                      onFilesChange(files.filter((_, fileIndex) => fileIndex !== index),
                      );
                    }}
                      className="absolute top-1/2 left-1/2 flex h-8 w-8 -translate-x-1/2 -translate-y-1/2 items-center justify-center 
                        rounded-full bg-dark/50 cursor-pointer backdrop-blur-[4px] hover:bg-dark/70"                      >
                    <img src="/icons/delete.svg" alt="Delete photo" />
                  </button>      
                </>
              )}      
            </div>
          ))}
        </div>
      )}

      <button
        type="button"
        onClick={() => fileInputRef.current?.click()}
        className="mt-5 px-6 py-[13.5px] border border-dark rounded-lg text-base font-normal leading-normal text-dark
          cursor-pointer transition-colors hover:bg-dark hover:text-white"
      >
        {buttonLabel}
      </button>

    </div>  
  );
}