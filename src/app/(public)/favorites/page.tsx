import { redirect } from 'next/navigation';

import { getProfileHref } from '@/features/profile/lib/profileNavigation';

export default function FavoritesPage() {
  redirect(getProfileHref('favorites'));
}
