import { useMemo } from 'react';

import { useGetOrderHistoryQuery } from '@/store/endpoints/orderHistoryEndpoints';

export function useArrivedOrders() {
  const { data, isError, refetch } = useGetOrderHistoryQuery();
  const orders = useMemo(() => data?.filter((order) => order.status === 'DELIVERED'), [data]);

  return { orders, isError, refetch };
}
