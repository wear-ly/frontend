import ShoppingBagOutlinedIcon from '@mui/icons-material/ShoppingBagOutlined';

import { location, orders } from '@/features/profile/ui/ProfileForm/icon/ProfileIcon';
import { formatMessage, useTranslation } from '@/i18n/useTranslation';
import type { Order } from '@/store/types';

type ArrivedOrderCardProps = {
  order: Order;
};

const dateFormat = new Intl.DateTimeFormat('uk-UA', {
  day: '2-digit',
  month: '2-digit',
  year: 'numeric',
});

const ArrivedOrderCard = ({ order }: ArrivedOrderCardProps) => {
  const { t, locale } = useTranslation();
  const money = new Intl.NumberFormat(locale === 'uk' ? 'uk-UA' : 'en-US', {
    style: 'currency',
    currency: order.currency_code,
    currencyDisplay: 'narrowSymbol',
    trailingZeroDisplay: 'stripIfInteger',
  });

  return (
    <article className="rounded border border-black/40 px-3 pt-4 pb-[19px] sm:px-[19px]">
      <header className="flex flex-col gap-6 sm:gap-10">
        <div className="flex flex-wrap items-center justify-between gap-x-11 gap-y-4">
          <h3 className="flex flex-col gap-3 font-sans text-base sm:gap-5">
            <span className="text-[#4d4d4d]">{t.orderFormList.orderId}</span>
            <span className="flex items-center gap-2.5 [&>svg]:size-6">
              {orders}
              {formatMessage(t.orderFormList.orderNumber, { id: order.id })}
            </span>
          </h3>
          <div className="flex flex-wrap items-center gap-x-11 gap-y-3 sm:pt-3.5">
            <p className="m-0 text-[#4d4d4d]">
              {formatMessage(t.orderFormList.orderDate, {
                date: dateFormat.format(new Date(order.created_at)),
              })}
            </p>
            <span className="flex h-[39px] min-w-[123px] items-center gap-2.5 rounded-md bg-[#afffb2] px-2.5 text-[#0b5d00]">
              <span className="size-2.5 rounded-full bg-[#00fd22]" aria-hidden="true" />
              {t.orderFormList.arrived}
            </span>
          </div>
        </div>
        <p className="m-0 flex items-center gap-3 sm:pl-2.5 [&>svg]:size-6 [&>svg]:shrink-0">
          {location}
          {order.shipping_address}
        </p>
      </header>

      <ul className="mt-8 flex flex-col gap-6 sm:mt-[52px] sm:gap-10">
        {order.items.map((item) => (
          <li
            key={item.id}
            className="flex min-h-[180px] overflow-hidden rounded-lg border border-black/40 sm:min-h-[237px]"
          >
            <div className="flex w-24 shrink-0 items-center justify-center bg-white-fa text-black/40 sm:w-[197px]">
              <ShoppingBagOutlinedIcon aria-hidden="true" />
            </div>
            <div className="flex min-w-0 flex-1 flex-wrap items-end justify-between gap-3 p-3 sm:flex-nowrap sm:py-[31px] sm:pr-[13px] sm:pl-[33px]">
              <div className="flex min-w-0 flex-col gap-[15px] self-center leading-[1.2]">
                <p className="m-0 font-heading">{item.product_name}</p>
                <p className="m-0 font-poppins font-light break-words text-black/45">
                  {formatMessage(t.orderFormList.productCode, { code: item.sku })}
                </p>
                <p className="m-0 text-xl leading-[1.2]">{item.size}</p>
                <p className="m-0 font-heading text-lg leading-[1.2] font-light">
                  {money.format(Number(item.unit_price))}
                </p>
              </div>
              <p
                aria-label={`${t.orderFormList.quantity}: ${item.quantity}`}
                className="m-0 ml-auto flex h-[46px] min-w-[63px] items-center justify-center rounded-[10px] border border-black/40 px-3 text-xl"
              >
                {item.quantity}
              </p>
            </div>
          </li>
        ))}
      </ul>

      <footer className="mt-6 flex flex-wrap items-center justify-between gap-3 rounded-md bg-[#f7f7f6] p-3 sm:mt-[41px] sm:min-h-12 sm:py-0 sm:pr-0 sm:pl-2.5">
        <p className="m-0 font-heading text-lg leading-[1.2] font-medium">
          {formatMessage(t.orderFormList.total, {
            amount: money.format(Number(order.total_amount)),
          })}
        </p>
        <div className="flex flex-wrap gap-3.5">
          <button type="button" className="h-12 min-w-[130px] rounded-md bg-black px-4 text-white">
            {t.orderFormList.reorder}
          </button>
          <button
            type="button"
            className="h-12 min-w-[130px] rounded-md border border-black/40 px-4"
          >
            {t.orders.details}
          </button>
        </div>
      </footer>
    </article>
  );
};

export default ArrivedOrderCard;
