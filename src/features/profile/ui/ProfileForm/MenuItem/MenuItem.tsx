import { ReactNode } from 'react';

type MenuItemProps = {
  icon: ReactNode;
  name: string;
  isActive: boolean;
  onClick: () => void;
};

const MenuItem = ({ icon, name, isActive, onClick }: MenuItemProps) => {
  const baseClasses =
    'flex items-center gap-[4px] py-[12px] text-base whitespace-nowrap rounded-lg border cursor-pointer';
  const stateClasses = isActive
    ? 'px-[30.5px] text-white bg-black border-black'
    : 'px-[19.5px] text-[#4d4d4d] border-[#4d4d4d]';

  return (
    <button type="button" className={`${baseClasses} ${stateClasses}`} onClick={onClick}>
      <span
        className="flex items-center justify-center w-[24px] h-[24px] stroke-current"
        aria-hidden="true"
      >
        {icon}
      </span>
      <span>{name}</span>
    </button>
  );
};

export default MenuItem;
