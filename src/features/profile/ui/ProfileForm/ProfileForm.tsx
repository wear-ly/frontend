'use client';

import { useRouter, useSearchParams } from 'next/navigation';
import type { ReactNode } from 'react';
import { useSelector } from 'react-redux';

import { useAuth } from '@/features/auth/hooks/useAuth';
import {
  getProfileHref,
  parseNavParam,
  PROFILE_TABS,
  type ProfileTab,
} from '@/features/profile/lib/profileNavigation';
import AddressesList from '@/features/profile/ui/ProfileForm/AddressesList/AddressesList';
import {
  exit,
  heart,
  location,
  orders,
  user,
} from '@/features/profile/ui/ProfileForm/icon/ProfileIcon';
import MenuItem from '@/features/profile/ui/ProfileForm/MenuItem/MenuItem';
import OrderFormList from '@/features/profile/ui/ProfileForm/OrderFormList/OrderFormList';
import ProfileFormList from '@/features/profile/ui/ProfileForm/ProfileFormList/ProfileFormList';
import ProfilePlaceholder from '@/features/profile/ui/ProfileForm/ProfilePlaceholder/ProfilePlaceholder';
import { useTranslation } from '@/i18n/useTranslation';
import { selectCurrentUser } from '@/store/slices/userSlice';

const ProfileForm = () => {
  const { t } = useTranslation();
  const router = useRouter();
  const searchParams = useSearchParams();
  const { logoutUser } = useAuth();
  const currentUser = useSelector(selectCurrentUser);
  const activeTab = parseNavParam(searchParams.get('tab'), PROFILE_TABS, 'profile');

  const tabs: Record<ProfileTab, { name: string; icon: ReactNode }> = {
    profile: { name: t.account.profile, icon: user },
    favorites: { name: t.account.favorites, icon: heart },
    addresses: { name: t.account.addresses, icon: location },
    orders: { name: t.account.myOrders, icon: orders },
  };

  const tabContent: Record<ProfileTab, ReactNode> = {
    profile: <ProfileFormList />,
    favorites: (
      <div className="mt-11">
        <ProfilePlaceholder title={t.account.favorites} description={t.stub.wishlist.description} />
      </div>
    ),
    addresses: <AddressesList />,
    orders: <OrderFormList />,
  };

  const handleLogOut = () => {
    router.replace('/');
    logoutUser();
  };

  const firstName = currentUser?.first_name?.trim() ?? '';
  const lastName = currentUser?.last_name?.trim() ?? '';
  const displayName = [firstName, lastName].filter(Boolean).join(' ');

  return (
    <div className="pt-6 pb-20 lg:pt-10">
      <div className="flex flex-col gap-6 border-y border-black/40 py-6 lg:min-h-[145px] lg:flex-row lg:items-end lg:gap-0 lg:pb-[31px]">
        <div className="lg:w-[237px] lg:shrink-0 lg:pr-4 xl:w-[325px] xl:pl-[39px]">
          <div className="text-[20px] leading-7 text-[#4d4d4d]">{t.account.hello}</div>
          {displayName && (
            <span
              className="mt-[11px] line-clamp-2 font-heading break-words text-2xl leading-10 font-bold text-black lg:text-[32px]"
              title={displayName}
            >
              {displayName}
            </span>
          )}
        </div>
        <nav aria-label={t.account.account} className="flex flex-wrap gap-3 lg:gap-[18px]">
          {PROFILE_TABS.map((tab) => (
            <MenuItem
              key={tab}
              icon={tabs[tab].icon}
              name={tabs[tab].name}
              href={getProfileHref(tab)}
              isActive={activeTab === tab}
            />
          ))}
          <MenuItem icon={exit} name={t.account.logOut} onClick={handleLogOut} />
        </nav>
      </div>
      {tabContent[activeTab]}
    </div>
  );
};

export default ProfileForm;
