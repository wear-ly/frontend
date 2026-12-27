'use client';

import { useTranslation } from '@/i18n/useTranslation';
import Skeleton from '@/widgets/Skeleton/Skeleton';
import SkeletonRegion from '@/widgets/Skeleton/SkeletonRegion';
import SkeletonText from '@/widgets/Skeleton/SkeletonText';

export default function PersonalDataSkeleton() {
  const { t } = useTranslation();

  const sections = [
    {
      title: t.profile.personalDataTitle,
      className: 'bg-[#FAFAFA] p-[21px]',
      rows: [
        [t.profile.firstName, t.profile.lastName],
        [t.profile.middleName, t.profile.birthday],
        [t.profile.gender, t.profile.phoneNumber],
      ],
    },
    {
      title: t.profile.sizes,
      className: 'mt-[24px] p-[22px] pb-[18px]',
      rows: [[t.profile.clothing, t.profile.shoeSize]],
    },
    {
      title: t.profile.accountDetails,
      className: 'p-[22px]',
      rows: [[t.profile.email, t.profile.password]],
    },
  ];

  return (
    <SkeletonRegion className="max-w-[846px]">
      {sections.map((section) => (
        <div
          key={section.title}
          className={`flex flex-col gap-[26px] rounded-lg ${section.className}`}
        >
          <div className="flex items-center gap-[14px]">
            <p className="mb-0 font-heading text-[20px] font-normal">
              <SkeletonText>{section.title}</SkeletonText>
            </p>
            <Skeleton className="size-6 shrink-0 rounded" />
          </div>
          {section.rows.map((labels) => (
            <div key={labels.join()} className="flex gap-[20px]">
              {labels.map((label) => (
                <div
                  key={label}
                  className="flex max-w-[391px] min-w-0 flex-1 flex-col gap-[20px] font-poppins"
                >
                  <div>
                    <SkeletonText>{label}</SkeletonText>
                  </div>
                  <Skeleton className="h-[48px] rounded-lg" />
                </div>
              ))}
            </div>
          ))}
        </div>
      ))}

      <Skeleton className="mx-auto mt-13 h-12 w-[140px] rounded-[10px]" />

      <div className="my-20 flex justify-between rounded-[12px] border border-black/10 p-[12px]">
        <div>
          <p className="mb-[12px] text-[16px]">
            <SkeletonText>{t.profile.deleteAccountTitle}</SkeletonText>
          </p>
          <p className="m-0 max-w-[72%] text-[16px] leading-[18px]">
            <SkeletonText>{t.profile.deleteAccountWarning}</SkeletonText>
          </p>
        </div>
        <div className="self-center rounded-lg border border-black/10 px-[10px] py-[13px] text-center text-[16px]">
          <SkeletonText>{t.profile.deleteAccountTitle}</SkeletonText>
        </div>
      </div>
    </SkeletonRegion>
  );
}
