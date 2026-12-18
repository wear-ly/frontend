import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';

import { faStar as emptyStar } from '@fortawesome/free-regular-svg-icons';
import { faStar as filledStar } from '@fortawesome/free-solid-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';

import {
  MAX_COMMENT_LENGTH,
  MAX_PHOTOS,
  MAX_PHOTO_SIZE,
  PHOTO_ACCEPT,
  PHOTO_ALLOWED_TYPES,
  MAX_VIDEOS,
  MAX_VIDEO_SIZE,
  VIDEO_ACCEPT,
  VIDEO_ALLOWED_TYPES,
} from '@/features/reviews/config/reviewConfig';

import { createPhraseRegex, isPhraseSelected } from '@/features/reviews/lib/reviewPhraseUtils';

import { formatMessage, useTranslation } from '@/i18n/useTranslation';
import RatingStars from '@/features/reviews/ui/RatingStars/RatingStars';
import FileUpload from '@/features/reviews/ui/FileUpload/FileUpload';
import ReviewMediaPreview from '@/features/reviews/ui/ReviewMediaPreview/ReviewMediaPreview';

import type { UploadedFile } from '@/features/reviews/model/types';

type LeaveReviewModalContentProps = {
  onClose: () => void;
  productImage: string;
  productBrand: string;
  productName: string;
  productSize: string;
  productCode: string;
};

export default function LeaveReviewModalContent({
  onClose,
  productImage,
  productBrand,
  productName,
  productSize,
  productCode,
}: LeaveReviewModalContentProps) {
  const { locale, t } = useTranslation();
  const objectUrlsRef = useRef(new Set<string>());

  const [rating, setRating] = useState<number | null>(null);
  const [comment, setComment] = useState('');
  const [photos, setPhotos] = useState<UploadedFile[]>([]);
  const [videos, setVideos] = useState<UploadedFile[]>([]);
  const [reviewStatus, setReviewStatus] = useState<'editing' | 'submitting' | 'submitted'>(
    'editing',
  );
  const [submittedAt, setSubmittedAt] = useState<Date | null>(null);

  const stars = Array.from({ length: 5 });
  const canSubmitReview =
    rating !== null || comment.trim().length > 0 || photos.length > 0 || videos.length > 0;

  const syncObjectUrls = (prev: UploadedFile[], next: UploadedFile[]) => {
    const nextIds = new Set(next.map((file) => file.id));

    prev.forEach((file) => {
      if (!nextIds.has(file.id)) {
        URL.revokeObjectURL(file.url);
        objectUrlsRef.current.delete(file.url);
      }
    });

    next.forEach((file) => objectUrlsRef.current.add(file.url));
  };

  const handlePhotosChange = (next: UploadedFile[]) => {
    syncObjectUrls(photos, next);
    setPhotos(next);
  };

  const handleVideosChange = (next: UploadedFile[]) => {
    syncObjectUrls(videos, next);
    setVideos(next);
  };

  const handleSubmit = () => {
    setReviewStatus('submitting');
  };

  const handleQuickReviewClick = (phrase: string) => {
    setComment((prevComment) => {
      const phraseRegex = createPhraseRegex(phrase);
      const isSelected = phraseRegex.test(prevComment);

      if (isSelected) {
        return prevComment
          .replace(phraseRegex, '$1')
          .replace(/\s{2,}/g, ' ')
          .trim();
      }
      return prevComment ? `${prevComment} ${phrase}` : phrase;
    });
  };

  const canAddPhrase = (comment: string, phrase: string) => {
    const separator = comment.trim() ? ' ' : '';
    return comment.length + separator.length + phrase.length <= MAX_COMMENT_LENGTH;
  };

  useEffect(() => {
    if (reviewStatus !== 'submitting') return;

    const timer = setTimeout(() => {
      setSubmittedAt(new Date());
      setReviewStatus('submitted');
    }, 1500);

    return () => {
      clearTimeout(timer);
    };
  }, [reviewStatus]);

  useEffect(() => {
    const objectUrls = objectUrlsRef.current;

    return () => {
      objectUrls.forEach((url) => {
        URL.revokeObjectURL(url);
      });

      objectUrls.clear();
    };
  }, []);

  return (
    <div className="w-full max-w-[974px] p-8 bg-white" onClick={(event) => event.stopPropagation()}>
      <div className="flex justify-between">
        <h2 className="text-lg text-gray">{t.leaveReview.title}</h2>
        <button
          type="button"
          className="flex h-8 w-8 items-center justify-center border-0 p-0 bg-transparent text-lg font-normal leading-none 
              text-gray cursor-pointer transition-colors hover:text-black"
          onClick={onClose}
          aria-label={t.leaveReview.close}
        >
          ✕
        </button>
      </div>

      {/* Product and rating */}
      <div
        className={`mt-[42px] p-5 ${reviewStatus !== 'editing' ? '' : 'border border-gray rounded-lg'}`}
      >
        <div className="mb-5 flex items-start justify-between gap-4">
          {/* Product card */}
          <div className="w-fit border border-[#8B8B8B] rounded-lg overflow-hidden">
            <div className="flex">
              <div>
                <Image
                  src={productImage}
                  alt={productName}
                  width={72}
                  height={98}
                  className="object-cover"
                />
              </div>

              <div className="flex flex-col justify-center mx-4">
                <div className="flex items-center gap-4 leading-[1.2] tracking-[0] text-dark">
                  {productBrand && <div className="text-base font-bold">{productBrand}</div>}
                  <div className="font-heading text-base font-normal">{productName}</div>
                  <div className="text-[20px] font-normal">{productSize}</div>
                </div>
                <div className="mt-2 font-[family-name:var(--font-poppins)] text-base font-light text-gray">
                  {t.leaveReview.productCode}: {productCode}
                </div>
              </div>
            </div>
          </div>

          {/* Submission date */}
          {reviewStatus === 'submitted' && submittedAt && (
            <p className="mb-0 text-base font-normal leading-[1.2] text-dark">
              {submittedAt.toLocaleDateString(locale === 'uk' ? 'uk-UA' : 'en-US')}
            </p>
          )}
        </div>

        {reviewStatus === 'editing' ? (
          <RatingStars rating={rating} onRatingChange={setRating} />
        ) : (
          <div className="flex items-center gap-3 text-lg text-dark">
            {stars.map((_, index) => (
              <FontAwesomeIcon key={index} icon={index < (rating ?? 0) ? filledStar : emptyStar} />
            ))}
          </div>
        )}
        <p className="mt-5 mb-0 text-base font-normal leading-[1.2] text-[#8B8B8B]">
          {t.leaveReview.label}
        </p>
      </div>

      {/* Submitted review */}
      {reviewStatus !== 'editing' && (
        <>
          <div className="mt-6 border-t border-gray">
            <p className="mt-6 mb-0 text-base font-normal leading-[1.2] text-gray">
              {t.leaveReview.commentTitle}
            </p>
            <p className="mt-2 mb-0 text-base font-normal leading-[1.2] text-dark">{comment}</p>
          </div>

          <ReviewMediaPreview mediaType="image" files={photos} title={t.leaveReview.addedPhoto} />

          <ReviewMediaPreview mediaType="video" files={videos} title={t.leaveReview.addedVideo} />

          {reviewStatus === 'submitting' && (
            <div className="mt-6 border-t border-gray pt-6">
              <p className="my-10 text-base text-center font-normal leading-[1.2] text-dark">
                {t.leaveReview.sendingReview}
              </p>
            </div>
          )}

          {reviewStatus === 'submitted' && (
            <div className="mt-6 border-t border-gray pt-6">
              <div className="mx-auto flex w-fit flex-col items-center justify-center p-6 border border-gray rounded-lg">
                <div className="flex items-center gap-3">
                  <Image src="/icons/V.svg" alt="" width={18} height={25} />
                  <p className="mb-0 tracking-wider font-bold leading-normal">
                    {t.leaveReview.reviewSentSuccessfully}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={onClose}
                  className="mt-6 px-5 py-[11.5px] rounded-lg bg-dark text-base font-normal leading-normal text-white
                    cursor-pointer transition-colors hover:bg-dark/80"
                >
                  {t.leaveReview.close}
                </button>
              </div>
            </div>
          )}
        </>
      )}

      {/* Review form */}
      {reviewStatus === 'editing' && (
        <>
          <div className="mt-[42px]">
            <p className="mb-0 text-base font-normal leading-[1.2] text-dark">
              {t.leaveReview.commentTitle}
            </p>

            <p className="mt-4 mb-0 text-sm font-normal leading-[1.2] text-[#8B8B8B]">
              {t.leaveReview.quickReviewTitle}
            </p>
            <div className="mt-3 flex flex-wrap gap-2">
              {t.leaveReview.quickReviews.map((phrase) => (
                <button
                  key={phrase}
                  type="button"
                  disabled={!isPhraseSelected(comment, phrase) && !canAddPhrase(comment, phrase)}
                  onClick={() => handleQuickReviewClick(phrase)}
                  className={`p-2 text-sm text-dark leading-normal border border-[#8B8B8B] rounded-sm cursor-pointer disabled:cursor-not-allowed
                    ${isPhraseSelected(comment, phrase) ? 'bg-[#E9EDF7]' : 'bg-white'}`}
                >
                  {phrase}
                </button>
              ))}
            </div>
            <p className="mt-4 mb-0 text-sm font-normal leading-[1.2] text-[#8B8B8B]">
              {t.leaveReview.orWriteComment}
            </p>
            <textarea
              value={comment}
              onChange={(event) => setComment(event.target.value)}
              maxLength={MAX_COMMENT_LENGTH}
              placeholder={t.leaveReview.commentPlaceholder}
              className="mt-4 min-h-[134px] w-full px-3 py-[10px] border border-[#E9EDF7] rounded-sm text-base leading-normal text-dark 
              placeholder:leading-[1.2] placeholder:text-[#8B8B8B] focus:border-dark"
            />
            <p className="m-2 text-base font-normal leading-[1.2] text-[#8B8B8B]">
              {formatMessage(t.leaveReview.maxCharacters, {
                current: comment.length,
                total: MAX_COMMENT_LENGTH,
              })}
            </p>
          </div>

          <FileUpload
            mediaType="image"
            accept={PHOTO_ACCEPT}
            allowedTypes={PHOTO_ALLOWED_TYPES}
            files={photos}
            onFilesChange={handlePhotosChange}
            maxFiles={MAX_PHOTOS}
            maxFileSize={MAX_PHOTO_SIZE}
            title={t.leaveReview.addPhotoTitle}
            description={t.leaveReview.addPhotoDescription}
            buttonLabel={t.leaveReview.addPhotoButton}
          />

          <FileUpload
            mediaType="video"
            accept={VIDEO_ACCEPT}
            allowedTypes={VIDEO_ALLOWED_TYPES}
            files={videos}
            onFilesChange={handleVideosChange}
            maxFiles={MAX_VIDEOS}
            maxFileSize={MAX_VIDEO_SIZE}
            title={t.leaveReview.addVideoTitle}
            description={t.leaveReview.addVideoDescription}
            buttonLabel={t.leaveReview.addVideoButton}
          />

          <button
            type="button"
            onClick={handleSubmit}
            disabled={!canSubmitReview}
            className="mt-[42px] px-5 py-[11.5px] rounded-lg bg-dark text-base font-normal leading-normal text-white
              cursor-pointer transition-colors hover:bg-dark/80 disabled:bg-dark/35 disabled:cursor-not-allowed"
          >
            {t.leaveReview.submitReviewButton}
          </button>
        </>
      )}
    </div>
  );
}
