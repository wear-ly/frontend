import { formatMessage, useTranslation } from '@/i18n/useTranslation';

type OrdersPaginationProps = {
  page: number;
  pageCount: number;
  onChange: (page: number) => void;
};

const buttonClass =
  'flex size-10 items-center justify-center rounded-lg border border-black text-base transition-colors disabled:cursor-not-allowed disabled:opacity-40';
const inactiveClass = 'bg-white text-black enabled:hover:bg-gray-200';

const OrdersPagination = ({ page, pageCount, onChange }: OrdersPaginationProps) => {
  const { t } = useTranslation();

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
        disabled={page === 1}
        onClick={() => onChange(page - 1)}
      >
        ‹
      </button>
      {Array.from({ length: pageCount }, (_, index) => {
        const itemPage = index + 1;
        const isActive = itemPage === page;

        return (
          <button
            key={itemPage}
            type="button"
            aria-label={formatMessage(t.orderFormList.page, { page: itemPage })}
            aria-current={isActive ? 'page' : undefined}
            className={`${buttonClass} ${isActive ? 'bg-black text-white' : inactiveClass}`}
            onClick={() => onChange(itemPage)}
          >
            {itemPage}
          </button>
        );
      })}
      <button
        type="button"
        aria-label={t.orderFormList.nextPage}
        className={`${buttonClass} ${inactiveClass}`}
        disabled={page === pageCount}
        onClick={() => onChange(page + 1)}
      >
        ›
      </button>
    </nav>
  );
};

export default OrdersPagination;
