'use client';

import { skipToken } from '@reduxjs/toolkit/query';
import Image from 'next/image';
import { useState } from 'react';

import { useAuth } from '@/features/auth/hooks/useAuth';
import FormInput from '@/features/profile/ui/ProfileForm/FormInput/FormInput';
import PersonalDataSkeleton from '@/features/profile/ui/ProfileForm/ProfileFormList/PersonalData/PersonalDataSkeleton';
import { useTranslation } from '@/i18n/useTranslation';
import {
  useGetProfileByIdQuery,
  usePatchProfileMutation,
} from '@/store/endpoints/profilesEndpoints';

interface ProfileForm {
  first_name: string;
  last_name: string;
  surname: string;
  birthday: string;
  phone: string;
}

type ProfileData = {
  first_name?: string | null;
  last_name?: string | null;
  surname?: string | null;
  birthday?: string | null;
  phone?: string | null;
};

function profileToForm(profile: ProfileData): ProfileForm {
  return {
    first_name: profile.first_name ?? '',
    last_name: profile.last_name ?? '',
    surname: profile.surname ?? '',
    birthday: profile.birthday ?? '',
    phone: profile.phone ?? '',
  };
}

function PersonalDataForm({ profile, userId }: { profile: ProfileData; userId: number }) {
  const { t } = useTranslation();
  const [patchProfile, { isLoading: isUpdating }] = usePatchProfileMutation();
  const [form, setForm] = useState<ProfileForm>(() => profileToForm(profile));

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      await patchProfile({
        profile_id: userId,
        body: form,
      }).unwrap();
    } catch (error) {
      console.error(error);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  return (
    <>
      <form onSubmit={handleSubmit} className="max-w-[846px]">
        <div className="flex flex-col gap-[26px] max-w-[846px] bg-[#FAFAFA] rounded-lg p-[21px]">
          <div className="flex items-center gap-[14px]">
            <p className="font-heading text-[20px] font-normal mb-0">
              {t.profile.personalDataTitle}
            </p>
            <button
              type="button"
              aria-label={t.profile.personalDataTitle}
              disabled
              className="opacity-40 cursor-not-allowed"
            >
              <Image src="/images/catalog/Edit.svg" alt="" width={24} height={24} />
            </button>
          </div>

          <div className="flex gap-[20px]">
            <FormInput
              id="firstName"
              name="first_name"
              type="text"
              label={t.profile.firstName}
              value={form.first_name}
              onChange={handleChange}
              placeholder={t.profile.firstNamePlaceholder}
            />
            <FormInput
              id="lastName"
              name="last_name"
              type="text"
              label={t.profile.lastName}
              value={form.last_name}
              onChange={handleChange}
              placeholder={t.profile.lastNamePlaceholder}
            />
          </div>
          <div className="flex gap-[20px]">
            <FormInput
              id="middleName"
              name="surname"
              type="text"
              label={t.profile.middleName}
              value={form.surname}
              onChange={handleChange}
              placeholder={t.profile.middleNamePlaceholder}
            />
            <FormInput
              id="birthday"
              name="birthday"
              type="text"
              label={t.profile.birthday}
              value={form.birthday}
              onChange={handleChange}
              placeholder={t.profile.birthdayPlaceholder}
            />
          </div>

          <div className="flex gap-[20px]">
            <FormInput
              id="gender"
              name="gender"
              type="text"
              label={t.profile.gender}
              onChange={handleChange}
              placeholder={t.profile.genderPlaceholder}
            />
            <FormInput
              id="phoneNumber"
              name="phone"
              type="tel"
              label={t.profile.phoneNumber}
              value={form.phone}
              onChange={handleChange}
              placeholder={t.profile.phoneNumberPlaceholder}
            />
          </div>
        </div>

        <div className="flex flex-col gap-[26px] max-w-[846px] rounded-lg p-[22px] pb-[18px] mt-[24px]">
          <div className="flex items-center gap-[14px]">
            <p className="font-heading text-[20px] font-normal mb-0">{t.profile.sizes}</p>
            <button
              type="button"
              aria-label={t.profile.sizes}
              disabled
              className="opacity-40 cursor-not-allowed"
            >
              <Image src="/images/catalog/Edit.svg" alt="" width={24} height={24} />
            </button>
          </div>

          <div className="flex gap-[20px]">
            <FormInput
              id="clothing"
              name="clothing_size"
              type="text"
              label={t.profile.clothing}
              onChange={handleChange}
              placeholder={t.profile.clothingPlaceholder}
            />
            <FormInput
              id="shoe_size"
              name="shoe_size"
              type="text"
              label={t.profile.shoeSize}
              onChange={handleChange}
              placeholder={t.profile.shoeSizePlaceholder}
            />
          </div>
        </div>

        <div className="flex flex-col gap-[26px] max-w-[846px] rounded-lg p-[22px]">
          <div className="flex items-center gap-[14px]">
            <p className="font-heading text-[20px] font-normal mb-0">{t.profile.accountDetails}</p>
            <button
              type="button"
              aria-label={t.profile.accountDetails}
              disabled
              className="opacity-40 cursor-not-allowed"
            >
              <Image src="/images/catalog/Edit.svg" alt="" width={24} height={24} />
            </button>
          </div>

          <div className="flex gap-[20px]">
            <FormInput
              id="email"
              name="email"
              type="email"
              label={t.profile.email}
              onChange={handleChange}
              placeholder={t.profile.emailPlaceholder}
            />
            <FormInput
              id="password"
              name="password"
              type="password"
              label={t.profile.password}
              placeholder={t.profile.passwordPlaceholder}
            />
          </div>
        </div>

        <div className="flex justify-center items-center mt-13 max-w-[846px]">
          <button
            className="btn-primary normal-case font-poppins w-[140px] p-[12px]"
            type="submit"
            disabled={isUpdating}
          >
            {isUpdating ? t.common.saving : t.profile.saveChanges}
          </button>
        </div>
        <div className="flex flex-row flex-1 border border-[#CF000059] py-[12px] p-[12px] rounded-[12px] my-20 justify-between">
          <div>
            <p className="text-[16px] text-[#C0392B] mb-[12px]">{t.profile.deleteAccountTitle}</p>
            <p className="text-[16px] text-[#9A9A97] leading-[18px] max-w-[72%] m-0">
              {t.profile.deleteAccountWarning}
            </p>
          </div>
          <button
            className="border border-[#DA000066] px-[10px] py-[13px] text-[#C0392B] text-[16px] rounded-lg self-center"
            type="button"
          >
            {t.profile.deleteAccountTitle}
          </button>
        </div>
      </form>
    </>
  );
}

const PersonalData = () => {
  const { t } = useTranslation();
  const { user } = useAuth();

  const userId = user?.id;
  const { data: profile, isLoading, isError } = useGetProfileByIdQuery(userId ?? skipToken);

  if (isLoading) return <PersonalDataSkeleton />;
  if (isError) return <div>{t.common.error}</div>;
  if (!profile || !userId) return null;

  return <PersonalDataForm key={userId} profile={profile} userId={userId} />;
};

export default PersonalData;
