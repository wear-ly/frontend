import { api } from '@/store/api';
import type { Order, OrderStatus } from '@/store/types';

export type OrderHistoryArgs = { status: OrderStatus; limit: number; offset: number };
type OrderHistoryPage = { orders: Order[]; total: number };
type OrderHistoryResponse = Order[] | { count: number; results: Order[] };

export const orderHistoryEndpoints = api.injectEndpoints({
  endpoints: (builder) => ({
    getOrderHistory: builder.query<OrderHistoryPage, OrderHistoryArgs>({
      query: (params) => ({ url: '/api/orders/', params }),
      transformResponse: (response: OrderHistoryResponse, _meta, { status, limit, offset }) => {
        if (!Array.isArray(response)) {
          return { orders: response.results, total: response.count };
        }

        const matching = response.filter((order) => order.status === status);
        return { orders: matching.slice(offset, offset + limit), total: matching.length };
      },
      providesTags: ['Order'],
    }),
  }),
  overrideExisting: process.env.NODE_ENV !== 'production',
});

export const { useGetOrderHistoryQuery } = orderHistoryEndpoints;
