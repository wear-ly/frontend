import type { ComponentProps } from 'react';

import FormInput from '@/features/profile/ui/ProfileForm/FormInput/FormInput';

type AddressInputProps = Omit<ComponentProps<typeof FormInput>, 'labelClassName'>;

const AddressInput = (props: AddressInputProps) => {
  return <FormInput {...props} labelClassName="text-base leading-6 font-normal opacity-70" />;
};

export default AddressInput;
