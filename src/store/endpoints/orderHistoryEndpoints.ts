import { api } from '@/store/api';
import { fetchAllPages } from '@/store/api/fetchAllPages';
import type { Order } from '@/store/types';

export const orderHistoryEndpoints = api.injectEndpoints({
  endpoints: (builder) => ({
    getOrderHistory: builder.query<Order[], void>({
      queryFn: (_arg, _api, _extra, baseQuery) => fetchAllPages<Order>(baseQuery, '/api/orders/'),
      providesTags: ['Order'],
    }),
  }),
  overrideExisting: process.env.NODE_ENV !== 'production',
});

export const { useGetOrderHistoryQuery } = orderHistoryEndpoints;
