import Link from 'next/link';

type SideNavItem<Id extends string> = {
  id: Id;
  label: string;
  href: string;
  count?: number;
};

type SideNavProps<Id extends string> = {
  label: string;
  items: SideNavItem<Id>[];
  activeId: Id;
};

const SideNav = <Id extends string>({ label, items, activeId }: SideNavProps<Id>) => {
  return (
    <nav
      aria-label={label}
      className="flex gap-3 overflow-x-auto pb-2 lg:w-[237px] lg:shrink-0 lg:flex-col lg:gap-8 lg:overflow-visible lg:pb-0 xl:w-[325px]"
    >
      {items.map(({ id, label: itemLabel, href, count }) => {
        const isActive = id === activeId;

        return (
          <Link
            key={id}
            href={href}
            scroll={false}
            aria-current={isActive ? 'page' : undefined}
            className={`flex h-12 w-[197px] shrink-0 items-center gap-2 rounded-lg font-heading text-base transition-colors ${
              count === undefined ? 'justify-center' : 'justify-between px-4'
            } ${isActive ? 'bg-black text-white' : 'bg-[#fafafa] text-dark hover:bg-gray-200'}`}
          >
            <span>{itemLabel}</span>
            {count !== undefined && <span>{count}</span>}
          </Link>
        );
      })}
    </nav>
  );
};

export default SideNav;
