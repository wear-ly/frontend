import { useRef, useState } from 'react';
import Image from 'next/image';

import type { UploadedFile } from '@/features/reviews/model/types';

type FileUploadProps = {
  mediaType: 'image' | 'video';
  accept: string;
  allowedTypes: string[];
  files: UploadedFile[];
  onFilesChange: (files: UploadedFile[]) => void;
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

  const [isDragging, setIsDragging] = useState(false);

  const handleDragOver = (event: React.DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = (event: React.DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    setIsDragging(false);
  };

  const addFiles = (incoming: File[]) => {
    const validFiles = incoming.filter(
      (file) => allowedTypes.includes(file.type) && file.size <= maxFileSize,
    );

    const availableSlots = Math.max(0, maxFiles - files.length);
    const filesToAdd = validFiles.slice(0, availableSlots);

    const uploadedFiles = filesToAdd.map((file) => ({
      id: crypto.randomUUID(),
      file,
      url: URL.createObjectURL(file),
    }));

    onFilesChange([...files, ...uploadedFiles]);
  };

  const handleDrop = (event: React.DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    setIsDragging(false);
    addFiles(Array.from(event.dataTransfer.files));
  };

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFiles = Array.from(event.target.files ?? []);
    event.target.value = '';
    addFiles(selectedFiles);
  };

  const handleRemoveFile = (fileId: string) => {
    onFilesChange(files.filter((file) => file.id !== fileId));
  };

  return (
    <div
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
      className={`mt-[42px] p-5 border rounded-lg transition-colors
        ${isDragging ? 'border-dark' : 'border-gray'}`}
    >
      <div className="text-base font-normal leading-[1.2] text-dark">{title}</div>
      <p className="mt-5 mb-0 text-base font-normal leading-[1.2] text-gray">{description}</p>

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
          {files.map((uploadedFile) => (
            <div
              key={uploadedFile.id}
              className="relative w-[102px] h-[102px] border border-gray rounded-sm overflow-hidden"
            >
              {mediaType === 'image' ? (
                <Image
                  src={uploadedFile.url}
                  alt={uploadedFile.file.name}
                  width={102}
                  height={102}
                  unoptimized
                  className="h-full w-full object-cover"
                />
              ) : (
                <video src={uploadedFile.url} className="h-full w-full object-cover" />
              )}

              <button
                type="button"
                onClick={() => handleRemoveFile(uploadedFile.id)}
                className="absolute top-1/2 left-1/2 flex h-8 w-8 -translate-x-1/2 -translate-y-1/2 items-center justify-center 
                    rounded-full bg-dark/50 cursor-pointer backdrop-blur-xs hover:bg-dark/70"
              >
                <Image src="/icons/delete.svg" alt="Remove file" width={16} height={16} />
              </button>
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
