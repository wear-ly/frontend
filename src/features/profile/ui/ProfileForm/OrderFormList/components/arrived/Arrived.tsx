'use client';

import { useRef, useState } from 'react';

import { pickMainImageUrl } from '@/features/catalog/lib/resolveVariantOffer';
import { ARRIVED_FIRST_PAGE } from '@/features/profile/lib/arrivedOrders';
import ArrivedOrderCard from '@/features/profile/ui/ProfileForm/OrderFormList/components/arrived/ArrivedOrderCard';
import OrdersPagination from '@/features/profile/ui/ProfileForm/OrderFormList/components/arrived/OrdersPagination';
import { useTranslation } from '@/i18n/useTranslation';
import { useGetProductImagesQuery } from '@/store/endpoints/catalogMetaEndpoints';
import { useGetOrderHistoryQuery } from '@/store/endpoints/orderHistoryEndpoints';

const Arrived = () => {
  const { t } = useTranslation();
  const listRef = useRef<HTMLDivElement>(null);
  const [offset, setOffset] = useState(ARRIVED_FIRST_PAGE.offset);
  const { data, isError, isFetching, refetch } = useGetOrderHistoryQuery({
    ...ARRIVED_FIRST_PAGE,
    offset,
  });
  const { data: images = [] } = useGetProductImagesQuery();

  const getImageUrl = (variantId: number | null) =>
    pickMainImageUrl(images.filter((image) => image.product_variant === variantId));

  const handlePageChange = (nextOffset: number) => {
    setOffset(nextOffset);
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

  if (!data) return <p role="status">{t.orderFormList.loading}</p>;

  if (data.total === 0) return <p>{t.orderFormList.empty}</p>;

  return (
    <div
      ref={listRef}
      aria-busy={isFetching}
      className={`flex scroll-mt-[calc(var(--site-header-offset)+24px)] flex-col gap-12 pb-12 transition-opacity ${
        isFetching ? 'opacity-50' : ''
      }`}
    >
      {data.orders.map((order) => (
        <ArrivedOrderCard key={order.id} order={order} getImageUrl={getImageUrl} />
      ))}
      <OrdersPagination
        limit={ARRIVED_FIRST_PAGE.limit}
        offset={offset}
        total={data.total}
        onChange={handlePageChange}
      />
    </div>
  );
};

export default Arrived;
