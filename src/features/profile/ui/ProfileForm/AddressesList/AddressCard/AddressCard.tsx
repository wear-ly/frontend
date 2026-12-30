'use client';

import type { Address } from '@/features/profile/ui/ProfileForm/AddressesList/types';
import { useTranslation } from '@/i18n/useTranslation';

type AddressCardProps = {
  address: Address;
  onEdit: () => void;
  onDelete: () => void;
  onSetDefault: () => void;
};

const buttonClass =
  'h-[50px] min-w-[82px] cursor-pointer rounded-lg border px-3 text-base transition-colors';

const AddressCard = ({ address, onEdit, onDelete, onSetDefault }: AddressCardProps) => {
  const { t } = useTranslation();
  const { isDefault } = address;
  const lines = [
    [address.street, address.apartment],
    [address.city, address.postcode],
    [address.country],
    [address.phone],
  ].map((parts) => parts.filter(Boolean).join(', '));

  return (
    <article
      className={`flex min-w-0 flex-col gap-6 rounded-lg border px-3 py-3.5 lg:min-h-[412px] ${
        isDefault ? 'border-black' : 'border-black/35'
      }`}
    >
      {isDefault && (
        <span className="flex h-11 w-fit items-center rounded-xl bg-black px-[10px] text-white">
          {t.address.default}
        </span>
      )}
      <span className="text-[1.25rem] leading-5 text-black">{t.address[address.type]}</span>
      <h3 className="font-heading text-2xl leading-[120%] font-bold break-words text-black">
        {address.firstName} {address.lastName}
      </h3>
      <address className="flex flex-col gap-3.5 text-base leading-[1.2] font-normal break-words text-black/60 not-italic">
        {lines.map((line, index) => (
          <span key={index}>{line}</span>
        ))}
      </address>
      <div className="mt-auto flex flex-wrap gap-6 border-t border-black/40 pt-6">
        <button
          type="button"
          className={`${buttonClass} border-[#4d4d4d] text-[#4d4d4d] hover:bg-gray-200 hover:text-black`}
          onClick={onEdit}
        >
          {t.address.edit}
        </button>
        <button
          type="button"
          className={`${buttonClass} border-[#DA000066] text-[#C0392B] hover:bg-[#DA00000D]`}
          onClick={onDelete}
        >
          {t.address.delete}
        </button>
        {!isDefault && (
          <button
            type="button"
            className={`${buttonClass} border-black bg-black text-white hover:bg-dark/80`}
            onClick={onSetDefault}
          >
            {t.address.setDefault}
          </button>
        )}
      </div>
    </article>
  );
};

export default AddressCard;
