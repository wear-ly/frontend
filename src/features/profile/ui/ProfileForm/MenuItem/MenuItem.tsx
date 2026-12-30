import Link from 'next/link';
import type { ReactNode } from 'react';

type MenuItemProps = {
  icon: ReactNode;
  name: string;
} & ({ href: string; isActive: boolean } | { onClick: () => void });

const baseClass =
  'flex h-[50px] min-w-[142px] cursor-pointer items-center justify-center gap-[4px] rounded-lg border px-4 text-base whitespace-nowrap transition-colors';
const activeClass = 'border-black bg-black text-white';
const inactiveClass = 'border-[#4d4d4d] text-[#4d4d4d] hover:bg-gray-200 hover:text-black';

const MenuItem = ({ icon, name, ...action }: MenuItemProps) => {
  const content = (
    <>
      <span className="flex size-6 items-center justify-center" aria-hidden="true">
        {icon}
      </span>
      <span>{name}</span>
    </>
  );

  if ('href' in action) {
    return (
      <Link
        href={action.href}
        scroll={false}
        aria-current={action.isActive ? 'page' : undefined}
        className={`${baseClass} ${action.isActive ? activeClass : inactiveClass}`}
      >
        {content}
      </Link>
    );
  }

  return (
    <button type="button" className={`${baseClass} ${inactiveClass}`} onClick={action.onClick}>
      {content}
    </button>
  );
};

export default MenuItem;
