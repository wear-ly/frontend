import type { FetchArgs, FetchBaseQueryError } from '@reduxjs/toolkit/query';

import { unwrapList } from '@/store/api/unwrapList';

type ListBaseQueryResult = { data?: unknown; error?: FetchBaseQueryError };
type ListBaseQuery = (
  arg: string | FetchArgs,
) => ListBaseQueryResult | PromiseLike<ListBaseQueryResult>;

const MAX_PAGES = 100;

function readNextUrl(response: unknown): string | null {
  if (!response || typeof response !== 'object') return null;
  const next = (response as { next?: unknown }).next;
  return typeof next === 'string' && next.length > 0 ? next : null;
}

function toRelativeUrl(next: string): string {
  const baseUrl = process.env.NEXT_PUBLIC_API_BASE_URL ?? '';
  if (baseUrl && next.startsWith(baseUrl)) {
    return next.slice(baseUrl.length) || '/';
  }

  try {
    const url = new URL(next);
    return `${url.pathname}${url.search}`;
  } catch {
    return next;
  }
}

export async function fetchAllPages<T>(
  baseQuery: ListBaseQuery,
  url: string,
): Promise<{ data: T[] } | { error: FetchBaseQueryError }> {
  const items: T[] = [];
  let nextUrl: string | null = url;

  for (let page = 0; nextUrl && page < MAX_PAGES; page += 1) {
    const result = await baseQuery(nextUrl);
    if (result.error) {
      return { error: result.error };
    }

    items.push(...unwrapList<T>(result.data));
    const next = readNextUrl(result.data);
    nextUrl = next ? toRelativeUrl(next) : null;
  }

  return { data: items };
}
