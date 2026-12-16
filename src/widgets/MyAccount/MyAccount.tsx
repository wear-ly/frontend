'use client';

import { useSelector } from 'react-redux';
import { usePathname, useRouter } from 'next/navigation';

import { useAuthOverlay } from '@/features/auth/context/AuthOverlayContext';
import { useSessionEmail } from '@/features/auth/hooks/useSessionEmail';
import { useTranslation } from '@/i18n/useTranslation';
import { selectIsAuthenticated, selectCurrentUser } from '@/store/slices/userSlice';
import { getHeaderActionClass, isActivePath } from '@/widgets/Header/headerActionClasses';

export default function MyAccount({
  isHeaderTransparent = false,
}: {
  isHeaderTransparent?: boolean;
}) {
  const { t } = useTranslation();
  const router = useRouter();
  const pathname = usePathname();
  const { hasSession, initials: hookInitials, email: hookEmail } = useSessionEmail();
  const isAuthenticated = useSelector(selectIsAuthenticated);
  const { isOpen, openAuth } = useAuthOverlay();
  const currentUser = useSelector(selectCurrentUser);

  const isActive = isActivePath(pathname, '/profile') || isOpen;

  const actionClass = (active: boolean) =>
    `${getHeaderActionClass(active)} cursor-pointer border-x-0 border-t-0 bg-transparent text-inherit no-underline [&_svg]:block`;

  const toggle = () => {
    if (hasSession && isAuthenticated) {
      router.push('/profile');
      return;
    }

    openAuth('login');
  };

  // 1. Беремо first_name + last_name із профілю (напр. "VD" для Victoria Doroshko)
  const firstInitial = currentUser?.first_name?.trim()[0] ?? '';
  const lastInitial = currentUser?.last_name?.trim()[0] ?? '';
  const nameInitials = `${firstInitial}${lastInitial}`;

  // 2. Якщо імені/прізвища немає — 2 літери з email (через getUserInitials у хуку)
  const emailFallback =
    hookInitials || (typeof hookEmail === 'string' ? hookEmail.slice(0, 2) : '');

  // 3. Останній резерв — email із current-user
  const profileEmail = currentUser?.user?.email ?? '';

  const finalInitials = (nameInitials || emailFallback || profileEmail.slice(0, 2)).toUpperCase();
  const showInitials = hasSession && isAuthenticated && Boolean(finalInitials);

  return (
    <button
      type="button"
      className={actionClass(isActive)}
      onClick={toggle}
      aria-expanded={isOpen}
      aria-controls="auth-overlay"
      aria-current={isActive ? 'page' : undefined}
      aria-label={hasSession && isAuthenticated ? t.account.profile : t.account.account}
    >
      {showInitials ? (
        <span
          className={`flex h-7 w-7 select-none items-center justify-center rounded-full font-(family-name:--font-unbounded) text-[11px] font-semibold leading-none tracking-wide uppercase ${
            isHeaderTransparent ? 'bg-white text-dark' : 'bg-dark text-white'
          }`}
          aria-hidden
        >
          {finalInitials}
        </span>
      ) : (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
          strokeWidth={1.5}
          stroke="currentColor"
          className="size-6"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M15.75 6a3.75 3.75 0 1 1-7.5 0 3.75 3.75 0 0 1 7.5 0ZM4.501 20.118a7.5 7.5 0 0 1 14.998 0A17.933 17.933 0 0 1 12 21.75c-2.676 0-5.216-.584-7.499-1.632Z"
          />
        </svg>
      )}
    </button>
  );
}
