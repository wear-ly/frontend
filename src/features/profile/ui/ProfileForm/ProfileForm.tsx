'use client';

import { useRouter } from 'next/navigation';
import { ReactNode, useMemo, useState } from 'react';
import { useSelector } from 'react-redux';

import { useAuth } from '@/features/auth/hooks/useAuth';
import {
  bell,
  exit,
  location,
  orders,
  user,
} from '@/features/profile/ui/ProfileForm/icon/ProfileIcon';
import MenuItem from '@/features/profile/ui/ProfileForm/MenuItem/MenuItem';
import OrderFormList from '@/features/profile/ui/ProfileForm/OrderFormList/OrderFormList';
import ProfileFormList from '@/features/profile/ui/ProfileForm/ProfileFormList/ProfileFormList';
import { useTranslation } from '@/i18n/useTranslation';
import { selectCurrentUser } from '@/store/slices/userSlice';

import AddressesList from '@/features/profile/ui/ProfileForm/AddressesList/AddressesList';
import MyBonuses from '@/features/profile/ui/ProfileForm/ProfileFormList/MyBonuses/MyBonuses';

type MenuId = 'profile' | 'bonuses' | 'orders' | 'addresses' | 'notifications' | 'out';

const ProfileForm = () => {
  const { t } = useTranslation();
  const router = useRouter();
  const { logoutUser } = useAuth();
  const currentUser = useSelector(selectCurrentUser);

  const tabMenuContent: Record<string, ReactNode> = {
    profile: <ProfileFormList />,
    orders: <OrderFormList />,
    addresses: <AddressesList />,
    bonuses: <MyBonuses />,
  };

  const [activeTab, setActiveTab] = useState<MenuId>('profile');
  const [activeMenuId, setActiveMenuId] = useState<MenuId>('profile');

  const listMain = useMemo(
    () => [
      { id: 'profile' as MenuId, name: t.account.profile, icon: user },
      { id: 'orders' as MenuId, name: t.account.myOrders, icon: orders },
      { id: 'addresses' as MenuId, name: t.account.addresses, icon: location },
      { id: 'notifications' as MenuId, name: t.account.notifications, icon: bell },
      { id: 'out' as MenuId, name: t.account.logOut, icon: exit },
    ],
    [t],
  );

  function handleMenuClick(id: MenuId) {
    if (id === 'out') {
      router.replace('/');
      logoutUser();
      return;
    }

    setActiveMenuId(id);
    setActiveTab(id);
  }

  const firstName = currentUser?.first_name?.trim() ?? '';
  const lastName = currentUser?.last_name?.trim() ?? '';
  const displayName = [firstName, lastName].filter(Boolean).join(' ');

  return (
    <div className="mx-[3%]">
      <div className="flex items-center justify-start px-[39px] gap-[12px] h-[15vh] border-t border-b border-black/40">
        <div className="mr-[3%] w-[216px] text-[#4d4d4d]">
          <div>{t.account.hello}</div>
          {displayName && (
            <span className="block text-black text-[32px] font-bold truncate">{displayName}</span>
          )}
        </div>
        {listMain.map((value) => (
          <MenuItem
            key={value.id}
            icon={value.icon}
            name={value.name}
            isActive={activeMenuId === value.id}
            onClick={() => handleMenuClick(value.id)}
          />
        ))}
      </div>
      {tabMenuContent[activeTab]}
    </div>
  );
};

export default ProfileForm;
