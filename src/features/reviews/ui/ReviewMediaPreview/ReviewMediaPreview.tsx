import Image from 'next/image';

import type { UploadedFile } from '@/features/reviews/model/types';

type ReviewMediaPreviewProps = {
  mediaType: 'image' | 'video';
  files: UploadedFile[];
  title: string;
};

export default function ReviewMediaPreview({ mediaType, files, title }: ReviewMediaPreviewProps) {
  if (files.length === 0) {
    return null;
  }

  return (
    <div className="mt-5">
      <p className="mt-2 mb-0 text-base font-normal leading-[1.2] text-gray">{title}</p>

      <div className="flex flex-wrap gap-4">
        {files.map((uploadedFile) => (
          <div
            key={uploadedFile.id}
            className="h-[102px] w-[102px] border border-gray rounded-sm overflow-hidden"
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
          </div>
        ))}
      </div>
    </div>
  );
}
