'use client';

import { useEffect, useMemo } from 'react';
import { useDispatch, useSelector } from 'react-redux';

import { useSessionEmail } from '@/features/auth/hooks/useSessionEmail';
import { toWishlistItem } from '@/features/wishlist/lib/favorites';
import { useGetFavoritesQuery } from '@/store/endpoints/favoritesEndpoints';
import { mergeRemoteWishlist } from '@/store/slices/wishlistSlice';
import type { RootState } from '@/store/store';
import type { ProductVariant } from '@/store/types';

const NO_VARIANTS: ProductVariant[] = [];

export function useWishlistItems(variants: ProductVariant[] = NO_VARIANTS) {
  const dispatch = useDispatch();
  const { hasSession } = useSessionEmail();
  const items = useSelector((state: RootState) => state.wishlist.items);

  const { data: remoteFavorites, isSuccess: isRemoteReady } = useGetFavoritesQuery(undefined, {
    skip: !hasSession,
  });

  const remoteItems = useMemo(
    () =>
      (remoteFavorites ?? [])
        .map((favorite) => toWishlistItem(favorite, variants))
        .filter((item) => Boolean(item.productId) || Boolean(item.variantId)),
    [remoteFavorites, variants],
  );

  useEffect(() => {
    if (!hasSession || !isRemoteReady || !remoteFavorites) return;
    dispatch(mergeRemoteWishlist(remoteItems));
  }, [dispatch, hasSession, isRemoteReady, remoteFavorites, remoteItems]);

  return { items, hasSession };
}
