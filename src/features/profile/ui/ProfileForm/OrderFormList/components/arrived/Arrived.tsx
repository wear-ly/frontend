'use client';

import { useRef, useState } from 'react';

import { useArrivedOrders } from '@/features/profile/lib/useArrivedOrders';
import ArrivedOrderCard from '@/features/profile/ui/ProfileForm/OrderFormList/components/arrived/ArrivedOrderCard';
import OrdersPagination from '@/features/profile/ui/ProfileForm/OrderFormList/components/arrived/OrdersPagination';
import { useTranslation } from '@/i18n/useTranslation';

const ORDERS_PER_PAGE = 5;

const Arrived = () => {
  const { t } = useTranslation();
  const listRef = useRef<HTMLDivElement>(null);
  const [page, setPage] = useState(1);
  const { orders, isError, refetch } = useArrivedOrders();

  const handlePageChange = (nextPage: number) => {
    setPage(nextPage);
    listRef.current?.scrollIntoView();
  };

  if (isError) {
    return (
      <div role="alert" className="flex flex-col items-start gap-4">
        <p className="m-0">{t.orderFormList.loadError}</p>
        <button
          type="button"
          className="rounded-lg border border-black px-4 py-2"
          onClick={() => refetch()}
        >
          {t.orderFormList.retry}
        </button>
      </div>
    );
  }

  if (!orders) return <p role="status">{t.orderFormList.loading}</p>;

  if (orders.length === 0) return <p>{t.orderFormList.empty}</p>;

  return (
    <div
      ref={listRef}
      className="flex scroll-mt-[calc(var(--site-header-offset)+24px)] flex-col gap-10 pb-12"
    >
      {orders.slice((page - 1) * ORDERS_PER_PAGE, page * ORDERS_PER_PAGE).map((order) => (
        <ArrivedOrderCard key={order.id} order={order} />
      ))}
      <OrdersPagination
        page={page}
        pageCount={Math.ceil(orders.length / ORDERS_PER_PAGE)}
        onChange={handlePageChange}
      />
    </div>
  );
};

export default Arrived;
