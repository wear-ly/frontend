export type AddressFields = {
  firstName: string;
  lastName: string;
  street: string;
  apartment: string;
  city: string;
  postcode: string;
  country: string;
  phone: string;
};

export type Address = AddressFields & {
  id: number;
  type: 'delivery' | 'billing';
  isDefault: boolean;
};
