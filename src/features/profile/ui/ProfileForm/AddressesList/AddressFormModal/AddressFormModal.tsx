'use client';

import type { FormEvent } from 'react';

import AddressInput from '@/features/profile/ui/ProfileForm/AddressesList/AddressInput/AddressInput';
import type { AddressFields } from '@/features/profile/ui/ProfileForm/AddressesList/types';
import { useTranslation } from '@/i18n/useTranslation';
import Modal from '@/widgets/ModalWindow/Modal';

type AddressFormModalProps = {
  title: string;
  initialValues?: AddressFields;
  onSubmit: (values: AddressFields) => void;
  onClose: () => void;
};

type AddressFormField = {
  name: keyof AddressFields;
  label: string;
  placeholder: string;
};

const buttonClass =
  'flex h-[50px] flex-1 cursor-pointer items-center justify-center rounded-lg border px-4 font-heading text-base transition-colors sm:max-w-[200px]';

const AddressFormModal = ({ title, initialValues, onSubmit, onClose }: AddressFormModalProps) => {
  const { t } = useTranslation();

  const fields: AddressFormField[] = [
    { name: 'firstName', label: t.address.firstName, placeholder: 'John' },
    { name: 'lastName', label: t.address.lastName, placeholder: 'Smith' },
    { name: 'street', label: t.address.streetAddress, placeholder: '14 Kensington Gardens Square' },
    { name: 'apartment', label: t.address.apartment, placeholder: t.address.optional },
    { name: 'city', label: t.address.city, placeholder: 'London' },
    { name: 'postcode', label: t.address.postcode, placeholder: 'W2 4BQ' },
    { name: 'country', label: t.address.country, placeholder: 'United Kingdom' },
    { name: 'phone', label: t.address.phone, placeholder: '+38...' },
  ];

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const read = (name: keyof AddressFields) => String(data.get(name) ?? '').trim();

    onSubmit({
      firstName: read('firstName'),
      lastName: read('lastName'),
      street: read('street'),
      apartment: read('apartment'),
      city: read('city'),
      postcode: read('postcode'),
      country: read('country'),
      phone: read('phone'),
    });
  };

  return (
    <Modal title={title} onClose={onClose}>
      <form className="mt-8" onSubmit={handleSubmit}>
        <div className="grid gap-x-[18px] gap-y-6 sm:grid-cols-2">
          {fields.map(({ name, label, placeholder }) => (
            <div key={name} className={name === 'street' ? 'sm:col-span-2' : undefined}>
              <AddressInput
                id={`address-${name}`}
                name={name}
                type={name === 'phone' ? 'tel' : 'text'}
                label={label}
                placeholder={placeholder}
                defaultValue={initialValues?.[name]}
                required={name !== 'apartment'}
              />
            </div>
          ))}
        </div>
        <div className="mt-[46px] flex justify-end gap-[18px]">
          <button
            type="button"
            className={`${buttonClass} border-black/40 text-black hover:bg-gray-200`}
            onClick={onClose}
          >
            {t.address.cancel}
          </button>
          <button
            type="submit"
            className={`${buttonClass} border-black bg-black text-white hover:bg-dark/80`}
          >
            {t.address.saveChanges}
          </button>
        </div>
      </form>
    </Modal>
  );
};

export default AddressFormModal;
