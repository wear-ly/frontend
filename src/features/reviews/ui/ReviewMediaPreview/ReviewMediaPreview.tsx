type ReviewMediaPreviewProps = {
  mediaType: 'image' | 'video';
  files: File[];
  fileUrls: string[];
  title: string;
};

export default function ReviewMediaPreview({
  mediaType,
  files,
  fileUrls,
  title,
}: ReviewMediaPreviewProps) {
  if (files.length === 0) {
    return null;
  }
  
  return(
    <div className="mt-5">
      <p className="mt-2 mb-0 text-base font-normal leading-[1.2] text-gray">
        {title}
      </p>
      
      <div className="flex flex-wrap gap-4">
        {files.map((file, index) => (
          <div
            key={`${file.name}-${index}`}
            className="h-[102px] w-[102px] border border-gray rounded-sm overflow-hidden"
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
              </>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}