import type { FetchArgs, FetchBaseQueryError } from '@reduxjs/toolkit/query';

import { unwrapList } from '@/store/api/unwrapList';

type ListBaseQueryResult = { data?: unknown; error?: FetchBaseQueryError };
type ListBaseQuery = (
  arg: string | FetchArgs,
) => ListBaseQueryResult | PromiseLike<ListBaseQueryResult>;

const PARALLEL_REQUESTS = 6;

function getRemainingPageUrls(response: unknown, pageSize: number): string[] {
  if (!response || typeof response !== 'object' || pageSize === 0) return [];
  const { next, count } = response as { next?: unknown; count?: unknown };
  if (typeof next !== 'string' || !next || typeof count !== 'number') return [];

  const { pathname, searchParams } = new URL(next, 'http://localhost');
  const usesOffset = searchParams.has('offset');

  return Array.from({ length: Math.ceil(count / pageSize) - 1 }, (_item, index) => {
    const params = new URLSearchParams(searchParams);
    if (usesOffset) params.set('offset', String((index + 1) * pageSize));
    else params.set('page', String(index + 2));
    return `${pathname}?${params}`;
  });
}

export async function fetchAllPages<T>(
  baseQuery: ListBaseQuery,
  url: string,
): Promise<{ data: T[] } | { error: FetchBaseQueryError }> {
  const firstPage = await baseQuery(url);
  if (firstPage.error) return { error: firstPage.error };

  const items = [...unwrapList<T>(firstPage.data)];
  const urls = getRemainingPageUrls(firstPage.data, items.length);

  for (let start = 0; start < urls.length; start += PARALLEL_REQUESTS) {
    const pages = await Promise.all(
      urls.slice(start, start + PARALLEL_REQUESTS).map((pageUrl) => baseQuery(pageUrl)),
    );

    for (const page of pages) {
      if (page.error) return { error: page.error };
      items.push(...unwrapList<T>(page.data));
    }
  }

  return { data: items };
}
