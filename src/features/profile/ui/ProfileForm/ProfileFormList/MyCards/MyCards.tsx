'use client';

import ProfilePlaceholder from '@/features/profile/ui/ProfileForm/ProfilePlaceholder/ProfilePlaceholder';
import { useTranslation } from '@/i18n/useTranslation';

const MyCards = () => {
  const { t } = useTranslation();

  return (
    <ProfilePlaceholder title={t.profile.myCards} description={t.profile.myCardsPlaceholder} />
  );
};

export default MyCards;
