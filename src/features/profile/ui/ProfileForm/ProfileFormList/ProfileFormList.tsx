'use client';

import { useState, type ReactNode } from 'react';

import ChangePassword from '@/features/profile/ui/ProfileForm/ProfileFormList/ChangePassword/ChangePassword';
import MyBonuses from '@/features/profile/ui/ProfileForm/ProfileFormList/MyBonuses/MyBonuses';
import MyCards from '@/features/profile/ui/ProfileForm/ProfileFormList/MyCards/MyCards';
import MyPromocodes from '@/features/profile/ui/ProfileForm/ProfileFormList/MyPromocodes/MyPromocodes';
import MyPurchases from '@/features/profile/ui/ProfileForm/ProfileFormList/MyPurchases/MyPurchases';
import PersonalData from '@/features/profile/ui/ProfileForm/ProfileFormList/PersonalData/PersonalData';
import Return from '@/features/profile/ui/ProfileForm/ProfileFormList/Return/Return';
import SideNav from '@/features/profile/ui/ProfileForm/SideNav/SideNav';
import { useTranslation } from '@/i18n/useTranslation';

const PROFILE_SECTIONS = [
  'my-purchases',
  'my-bonuses',
  'my-promocodes',
  'return',
  'personal-data',
  'change-password',
  'my-cards',
] as const;

type ProfileSection = (typeof PROFILE_SECTIONS)[number];

const SECTION_CONTENT: Record<ProfileSection, ReactNode> = {
  'my-purchases': <MyPurchases />,
  'my-bonuses': <MyBonuses />,
  'my-promocodes': <MyPromocodes />,
  return: <Return />,
  'personal-data': <PersonalData />,
  'change-password': <ChangePassword />,
  'my-cards': <MyCards />,
};

const ProfileFormList = () => {
  const { t } = useTranslation();
  const [activeSection, setActiveSection] = useState<ProfileSection>('personal-data');

  const labels: Record<ProfileSection, string> = {
    'my-purchases': t.profile.myPurchases,
    'my-bonuses': t.profile.myBonuses,
    'my-promocodes': t.profile.myPromocodes,
    return: t.profile.return,
    'personal-data': t.profile.personalData,
    'change-password': t.profile.changePassword,
    'my-cards': t.profile.myCards,
  };

  const items = PROFILE_SECTIONS.map((id) => ({
    id,
    label: labels[id],
  }));

  return (
    <div className="mt-11 flex min-h-[50vh] flex-col gap-8 lg:flex-row lg:gap-0">
      <SideNav
        label={t.account.profile}
        items={items}
        activeId={activeSection}
        onSelect={setActiveSection}
      />
      <div className="min-w-0 flex-1">{SECTION_CONTENT[activeSection]}</div>
    </div>
  );
};

export default ProfileFormList;
