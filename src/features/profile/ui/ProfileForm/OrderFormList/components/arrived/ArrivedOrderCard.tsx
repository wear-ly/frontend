import PlaceOutlinedIcon from '@mui/icons-material/PlaceOutlined';
import ShoppingBagOutlinedIcon from '@mui/icons-material/ShoppingBagOutlined';
import Image from 'next/image';

import { formatMessage, useTranslation } from '@/i18n/useTranslation';
import type { Order } from '@/store/types';

type ArrivedOrderCardProps = {
  order: Order;
  getImageUrl: (variantId: number | null) => string | undefined;
};

const ArrivedOrderCard = ({ order, getImageUrl }: ArrivedOrderCardProps) => {
  const { t, locale } = useTranslation();
  const intlLocale = locale === 'uk' ? 'uk-UA' : 'en-US';
  const money = new Intl.NumberFormat(intlLocale, {
    style: 'currency',
    currency: order.currency_code,
    currencyDisplay: 'narrowSymbol',
  });
  const orderDate = new Date(order.created_at).toLocaleDateString(intlLocale);

  return (
    <article className="overflow-hidden rounded-lg border border-black">
      <header className="flex flex-col gap-5 p-5">
        <div className="flex flex-wrap items-center justify-between gap-x-7 gap-y-3">
          <h3 className="text-base">{formatMessage(t.orders.orderId, { id: order.id })}</h3>
          <div className="flex flex-wrap items-center gap-x-7 gap-y-3">
            <p className="m-0">{formatMessage(t.orderFormList.orderDate, { date: orderDate })}</p>
            <span className="flex h-[30px] items-center gap-2 rounded-md bg-[#37ff3f]/40 px-3 text-sm text-[#0b5d00]">
              <span className="size-2 rounded-full bg-[#00fd22]" aria-hidden="true" />
              {t.orderFormList.arrived}
            </span>
          </div>
        </div>
        <p className="m-0 flex items-center gap-2">
          <PlaceOutlinedIcon aria-hidden="true" />
          {order.shipping_address}
        </p>
      </header>

      <ul className="flex flex-col gap-5 px-5 pb-5">
        {order.items.map((item) => {
          const imageUrl = getImageUrl(item.product_variant);

          return (
            <li
              key={item.id}
              className="flex gap-4 rounded-lg border border-black p-3 sm:gap-6 sm:p-5"
            >
              <div className="flex h-27 w-20 shrink-0 items-center justify-center rounded-lg bg-[#fafafa] text-black/40 sm:h-40 sm:w-30">
                {imageUrl ? (
                  <Image
                    src={imageUrl}
                    alt={item.product_name}
                    width={120}
                    height={160}
                    className="size-full object-contain"
                  />
                ) : (
                  <ShoppingBagOutlinedIcon aria-hidden="true" />
                )}
              </div>
              <div className="flex min-w-0 flex-1 flex-col gap-3">
                <p className="m-0 font-semibold">{item.product_name}</p>
                <p className="m-0">{item.color}</p>
                <p className="m-0 opacity-40">
                  {formatMessage(t.orderFormList.productCode, { code: item.sku })}
                </p>
                <p className="m-0 font-semibold">{item.size}</p>
                <div className="mt-auto flex flex-wrap items-center justify-between gap-2">
                  <p className="m-0 text-lg">{money.format(Number(item.unit_price))}</p>
                  <p
                    aria-label={`${t.orderFormList.quantity}: ${item.quantity}`}
                    className="m-0 rounded-lg border border-black px-6 py-2"
                  >
                    {item.quantity}
                  </p>
                </div>
              </div>
            </li>
          );
        })}
      </ul>

      <footer className="flex flex-wrap items-center justify-between gap-4 bg-[#f7f7f6] p-5">
        <p className="m-0 text-lg font-bold">
          {formatMessage(t.orderFormList.total, {
            amount: money.format(Number(order.total_amount)),
          })}
        </p>
        <div className="flex flex-wrap gap-3">
          <button
            type="button"
            className="min-w-25 rounded-lg border border-black bg-black px-4 py-2 text-white"
          >
            {t.orderFormList.reorder}
          </button>
          <button type="button" className="min-w-25 rounded-lg border border-black px-4 py-2">
            {t.orders.details}
          </button>
        </div>
      </footer>
    </article>
  );
};

export default ArrivedOrderCard;
