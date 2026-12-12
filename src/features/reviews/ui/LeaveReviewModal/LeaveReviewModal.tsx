import { useEffect, useState } from 'react';
import Image from 'next/image';

import { Poppins } from 'next/font/google';
import { faStar as emptyStar } from '@fortawesome/free-regular-svg-icons';
import { faStar as filledStar } from '@fortawesome/free-solid-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';

import { formatMessage, useTranslation } from '@/i18n/useTranslation';
import RatingStars from '@/features/reviews/ui/RatingStars/RatingStars';
import FileUpload from '@/features/reviews/ui/FileUpload/FileUpload';
import ReviewMediaPreview from '@/features/reviews/ui/ReviewMediaPreview/ReviewMediaPreview';

const poppins = Poppins({
  subsets: ['latin', 'latin-ext'],
  weight: ['300'],
  variable: '--font-poppins',
});

const MAX_COMMENT_LENGTH = 200;

const MAX_PHOTOS = 5;
const MAX_PHOTO_SIZE = 5 * 1024 * 1024;
const PHOTO_ACCEPT = 'image/jpeg, image/png';
const PHOTO_ALLOWED_TYPES = ['image/jpeg', 'image/png'];

const MAX_VIDEOS = 5;
const MAX_VIDEO_SIZE = 5 * 1024 * 1024;
const VIDEO_ACCEPT = 'video/mp4, video/x-msvideo';
const VIDEO_ALLOWED_TYPES = ['video/mp4', 'video/x-msvideo', 'video/avi'];

type LeaveReviewModalProps = {
  isOpen: boolean;
  onClose: () => void;
  productImage: string;
  productBrand: string;
  productName: string;
  productSize: string;
  productCode: string;
};

export default function LeaveReviewModal({
  isOpen,
  onClose,
  productImage,
  productBrand,
  productName,
  productSize,
  productCode,
}: LeaveReviewModalProps) {
  const { locale, t } = useTranslation();

  const [rating, setRating] = useState<number | null>(null);
  const [comment, setComment] = useState('');
  const [photos, setPhotos] = useState<File[]>([]);
  const [videos, setVideos] = useState<File[]>([]);
  const [photoUrls, setPhotoUrls] = useState<string[]>([]);
  const [videoUrls, setVideoUrls] = useState<string[]>([]);
  const [reviewStatus, setReviewStatus] = useState<'editing' | 'submitting' | 'submitted'>(
    'editing',
  );
  const [submittedAt, setSubmittedAt] = useState<Date | null>(null);

  const stars = Array.from({ length: 5 });
  const canSubmitReview =
    rating !== null || comment.trim().length > 0 || photoUrls.length > 0 || videos.length > 0;

  useEffect(() => {
    if (!isOpen) return undefined;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    document.documentElement.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.documentElement.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isOpen, onClose]);

  useEffect(() => {
    if (isOpen) return;

    // TODO: reset form state in the close handler instead of via effect
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setRating(null);
    setComment('');
    setPhotos([]);
    setVideos([]);
    setReviewStatus('editing');
    setSubmittedAt(null);
  }, [isOpen]);

  useEffect(() => {
    const urls = photos.map((photo) => URL.createObjectURL(photo));
    // TODO: derive photoUrls with useMemo instead of syncing via effect
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setPhotoUrls(urls);

    return () => {
      urls.forEach((url) => URL.revokeObjectURL(url));
    };
  }, [photos]);

  useEffect(() => {
    const urls = videos.map((url) => URL.createObjectURL(url));
    // TODO: derive videoUrls with useMemo instead of syncing via effect
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setVideoUrls(urls);

    return () => {
      urls.forEach((url) => URL.revokeObjectURL(url));
    };
  }, [videos]);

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

  if (!isOpen) {
    return null;
  }

  const handleSubmit = () => {
    setReviewStatus('submitting');
  };

  const isPhraseSelected = (comment: string, phrase: string) => {
    const escapedPhrase = phrase.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    const phraseRegex = new RegExp(`(^|\\s)${escapedPhrase}(?=$|\\s|[,;:])`);
    return phraseRegex.test(comment);
  };

  const canAddPhrase = (comment: string, phrase: string) => {
    const separator = comment.trim() ? ' ' : '';
    return comment.length + separator.length + phrase.length <= MAX_COMMENT_LENGTH;
  };

  const handleQuickReviewClick = (phrase: string) => {
    setComment((prevComment) => {
      const escapedPhrase = phrase.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
      const phraseRegex = new RegExp(`(^|\\s)${escapedPhrase}(?=$|\\s|[,;:])`);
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

  return (
    <div
      className={`${poppins.variable} fixed inset-0 z-[120] flex items-start justify-center 
      overflow-y-auto p-4 bg-black/20 backdrop-blur-[20px]`}
      onClick={onClose}
    >
      <div
        className="w-full max-w-[974px] p-8 bg-white"
        onClick={(event) => event.stopPropagation()}
      >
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
              <p className="mb-0 text-base font-normal leading-1.2 text-dark">
                {submittedAt.toLocaleDateString(locale === 'uk' ? 'uk-UA' : 'en-US')}
              </p>
            )}
          </div>

          {reviewStatus === 'editing' ? (
            <RatingStars rating={rating} onRatingChange={setRating} />
          ) : (
            <div className="flex items-center gap-3 text-lg text-dark">
              {stars.map((_, index) => (
                <FontAwesomeIcon
                  key={index}
                  icon={index < (rating ?? 0) ? filledStar : emptyStar}
                />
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

            <ReviewMediaPreview
              mediaType="image"
              files={photos}
              fileUrls={photoUrls}
              title={t.leaveReview.addedPhoto}
            />

            <ReviewMediaPreview
              mediaType="video"
              files={videos}
              fileUrls={videoUrls}
              title={t.leaveReview.addedVideo}
            />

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
                    <img src="/icons/V.svg" className="h-[25px] w-[18px]" />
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
              onFilesChange={setPhotos}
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
              onFilesChange={setVideos}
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
    </div>
  );
}
