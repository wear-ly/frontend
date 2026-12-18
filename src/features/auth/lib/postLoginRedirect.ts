const POST_LOGIN_REDIRECT_KEY = 'postLoginRedirect';

function isSafeInternalPath(value: string): boolean {
  return value.startsWith('/') && !value.startsWith('//');
}

export function savePostLoginRedirect(path: string) {
  if (typeof window === 'undefined') return;
  if (!isSafeInternalPath(path)) return;
  sessionStorage.setItem(POST_LOGIN_REDIRECT_KEY, path);
}

export function consumePostLoginRedirect(): string | null {
  if (typeof window === 'undefined') return null;
  const value = sessionStorage.getItem(POST_LOGIN_REDIRECT_KEY);
  if (!value) return null;
  sessionStorage.removeItem(POST_LOGIN_REDIRECT_KEY);
  return isSafeInternalPath(value) ? value : null;
}

export function peekPostLoginRedirect(): string | null {
  if (typeof window === 'undefined') return null;
  const value = sessionStorage.getItem(POST_LOGIN_REDIRECT_KEY);
  if (!value) return null;
  return isSafeInternalPath(value) ? value : null;
}

export function clearPostLoginRedirect() {
  if (typeof window === 'undefined') return;
  sessionStorage.removeItem(POST_LOGIN_REDIRECT_KEY);
}
