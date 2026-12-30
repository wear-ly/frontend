'use client';

import Image from 'next/image';
import { useCallback, useState } from 'react';

import addressJson from '@/data/profile_json/address_json/address.json';
import AddressCard from '@/features/profile/ui/ProfileForm/AddressesList/AddressCard/AddressCard';
import AddressFormModal from '@/features/profile/ui/ProfileForm/AddressesList/AddressFormModal/AddressFormModal';
import AddressInput from '@/features/profile/ui/ProfileForm/AddressesList/AddressInput/AddressInput';
import type { Address, AddressFields } from '@/features/profile/ui/ProfileForm/AddressesList/types';
import { useTranslation } from '@/i18n/useTranslation';

const AddressesList = () => {
  const { t } = useTranslation();
  const [addresses, setAddresses] = useState(addressJson as Address[]);
  const [editedAddress, setEditedAddress] = useState<Address | 'new' | null>(null);

  const closeModal = useCallback(() => setEditedAddress(null), []);

  const setDefaultAddress = (id: number) => {
    setAddresses((prev) => prev.map((item) => ({ ...item, isDefault: item.id === id })));
  };

  const deleteAddress = (id: number) => {
    setAddresses((prev) => {
      const rest = prev.filter((item) => item.id !== id);
      const hasDefault = rest.some((item) => item.isDefault);
      return hasDefault ? rest : rest.map((item, index) => ({ ...item, isDefault: index === 0 }));
    });
  };

  const saveAddress = (values: AddressFields) => {
    setAddresses((prev) => {
      if (editedAddress && editedAddress !== 'new') {
        return prev.map((item) => (item.id === editedAddress.id ? { ...item, ...values } : item));
      }

      const id = Math.max(0, ...prev.map((item) => item.id)) + 1;
      return [...prev, { ...values, id, type: 'delivery', isDefault: prev.length === 0 }];
    });
    closeModal();
  };

  return (
    <div className="mt-[42px]">
      <section className="mx-auto max-w-[1064px]">
        <h2 className="font-heading text-[20px] leading-[30px] font-normal">{t.address.address}</h2>
        <div className="mt-[42px] grid gap-x-5 gap-y-10.5 lg:grid-cols-2">
          {addresses.map((address) => (
            <AddressCard
              key={address.id}
              address={address}
              onEdit={() => setEditedAddress(address)}
              onDelete={() => deleteAddress(address.id)}
              onSetDefault={() => setDefaultAddress(address.id)}
            />
          ))}
          <button
            type="button"
            className="flex h-[188px] cursor-pointer flex-col items-center rounded-lg border border-black/30 px-4 pt-8 text-black/40 transition-colors hover:border-black hover:text-black"
            onClick={() => setEditedAddress('new')}
          >
            <span className="flex size-6 items-center justify-center">
              <svg
                viewBox="0 0 14 14"
                className="size-[14px]"
                fill="currentColor"
                aria-hidden="true"
              >
                <path d="M6.25 0h1.5v6.25H14v1.5H7.75V14h-1.5V7.75H0v-1.5h6.25z" />
              </svg>
            </span>
            <span className="mt-6 font-heading text-2xl leading-[30px]">{t.address.addNew}</span>
          </button>
        </div>
      </section>

      <hr className="my-10.5 border-black/40" />

      <section className="mx-auto max-w-[1064px] rounded-lg bg-[#fafafa] p-[21px]">
        <div className="flex items-center gap-[14px]">
          <h2 className="font-heading text-[20px] leading-6 font-normal">
            {t.address.billingAddress}
          </h2>
          <Image src="/images/catalog/Edit.svg" alt="" width={24} height={24} />
        </div>
        <form
          className="mt-[31px] grid gap-x-5 gap-y-[31px] md:grid-cols-2"
          onSubmit={(event) => event.preventDefault()}
        >
          <AddressInput
            id="billing-street"
            name="street"
            type="text"
            className="bg-white"
            label={t.address.streetAndHouseNumber}
            placeholder="221B Baker Street"
          />
          <AddressInput
            id="billing-floor"
            name="floor"
            type="text"
            inputMode="numeric"
            className="bg-white"
            label={t.address.floor}
            placeholder="2"
          />
          <AddressInput
            id="billing-city"
            name="city"
            type="text"
            className="bg-white"
            label={t.address.city}
            placeholder="London"
          />
          <AddressInput
            id="billing-postcode"
            name="postcode"
            type="text"
            className="bg-white"
            label={t.address.postalCode}
            placeholder="61000"
          />
        </form>
      </section>

      {editedAddress && (
        <AddressFormModal
          title={editedAddress === 'new' ? t.address.addNew : t.address.editAddress}
          initialValues={editedAddress === 'new' ? undefined : editedAddress}
          onSubmit={saveAddress}
          onClose={closeModal}
        />
      )}
    </div>
  );
};

export default AddressesList;
