export const PROFILE_TABS = ['profile', 'favorites', 'addresses', 'orders'] as const;

export const PROFILE_SECTIONS = [
  'my-purchases',
  'my-bonuses',
  'my-promocodes',
  'return',
  'personal-data',
  'change-password',
  'my-cards',
] as const;

export const ORDER_SECTIONS = ['delivery', 'arrived', 'canceled'] as const;

export type ProfileTab = (typeof PROFILE_TABS)[number];
export type ProfileSection = (typeof PROFILE_SECTIONS)[number];
export type OrderSection = (typeof ORDER_SECTIONS)[number];

export const getProfileHref = (tab: ProfileTab, section?: ProfileSection | OrderSection) => {
  const params = new URLSearchParams({ tab });
  if (section) params.set('section', section);
  return `/profile?${params}`;
};

export const parseNavParam = <Id extends string>(
  value: string | null,
  allowed: readonly Id[],
  fallback: Id,
): Id => allowed.find((id) => id === value) ?? fallback;
