import type { OrderHistoryArgs } from '@/store/endpoints/orderHistoryEndpoints';

export const ARRIVED_FIRST_PAGE: OrderHistoryArgs = { status: 'DELIVERED', limit: 5, offset: 0 };
