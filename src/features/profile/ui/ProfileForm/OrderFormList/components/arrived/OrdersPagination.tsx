import { formatMessage, useTranslation } from '@/i18n/useTranslation';

type OrdersPaginationProps = {
  limit: number;
  offset: number;
  total: number;
  onChange: (offset: number) => void;
};

const buttonClass =
  'flex size-10 items-center justify-center rounded-lg border border-black text-base transition-colors disabled:cursor-not-allowed disabled:opacity-40';
const inactiveClass = 'bg-white text-black enabled:hover:bg-gray-200';

const OrdersPagination = ({ limit, offset, total, onChange }: OrdersPaginationProps) => {
  const { t } = useTranslation();
  const pageCount = Math.ceil(total / limit);

  if (pageCount < 2) return null;

  return (
    <nav
      aria-label={t.orderFormList.pagination}
      className="flex flex-wrap items-center justify-center gap-2"
    >
      <button
        type="button"
        aria-label={t.orderFormList.previousPage}
        className={`${buttonClass} ${inactiveClass}`}
        disabled={offset === 0}
        onClick={() => onChange(offset - limit)}
      >
        ‹
      </button>
      {Array.from({ length: pageCount }, (_, index) => {
        const pageOffset = index * limit;
        const isActive = pageOffset === offset;

        return (
          <button
            key={pageOffset}
            type="button"
            aria-label={formatMessage(t.orderFormList.page, { page: index + 1 })}
            aria-current={isActive ? 'page' : undefined}
            className={`${buttonClass} ${isActive ? 'bg-black text-white' : inactiveClass}`}
            onClick={() => onChange(pageOffset)}
          >
            {index + 1}
          </button>
        );
      })}
      <button
        type="button"
        aria-label={t.orderFormList.nextPage}
        className={`${buttonClass} ${inactiveClass}`}
        disabled={offset + limit >= total}
        onClick={() => onChange(offset + limit)}
      >
        ›
      </button>
    </nav>
  );
};

export default OrdersPagination;
