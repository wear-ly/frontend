import type { ReactNode } from 'react';

type MenuItemProps = {
  icon: ReactNode;
  name: string;
  isActive?: boolean;
  onClick: () => void;
};

const baseClass =
  'flex h-[50px] min-w-[142px] cursor-pointer items-center justify-center gap-[4px] rounded-lg border px-4 text-base whitespace-nowrap transition-colors';
const activeClass = 'border-black bg-black text-white';
const inactiveClass = 'border-[#4d4d4d] text-[#4d4d4d] hover:bg-gray-200 hover:text-black';

const MenuItem = ({ icon, name, isActive = false, onClick }: MenuItemProps) => {
  return (
    <button
      type="button"
      aria-current={isActive ? 'page' : undefined}
      className={`${baseClass} ${isActive ? activeClass : inactiveClass}`}
      onClick={onClick}
    >
      <span className="flex size-6 items-center justify-center" aria-hidden="true">
        {icon}
      </span>
      <span>{name}</span>
    </button>
  );
};

export default MenuItem;
