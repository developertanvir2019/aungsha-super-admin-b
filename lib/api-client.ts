
interface TokenState {
  accessToken: string | null;
  refreshToken: string | null;
}

const STORAGE_KEY = 'sa_auth_tokens';
const COOKIE_NAME = 'sa_access_token';

const tokenState: TokenState = {
  accessToken: null,
  refreshToken: null,
};

function setAuthCookie(token: string | null) {
  if (typeof document === 'undefined') return;

  if (!token) {
    document.cookie = `${COOKIE_NAME}=; Path=/; Max-Age=0; SameSite=Lax; Secure`;
    return;
  }

  document.cookie = `${COOKIE_NAME}=${encodeURIComponent(token)}; Path=/; SameSite=Lax; Secure`;
}

export function initializeTokenStore(): void {
  if (typeof window === 'undefined') return;

  try {
    const stored = sessionStorage.getItem(STORAGE_KEY);
    if (!stored) return;

    const parsed = JSON.parse(stored) as TokenState;
    tokenState.accessToken = parsed.accessToken ?? null;
    tokenState.refreshToken = parsed.refreshToken ?? null;
    setAuthCookie(tokenState.accessToken);
  } catch {
    clearTokens();
  }
}

export function setTokens(accessToken: string, refreshToken: string): void {
  tokenState.accessToken = accessToken;
  tokenState.refreshToken = refreshToken;

  if (typeof window !== 'undefined') {
    sessionStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({
        accessToken,
        refreshToken,
      }),
    );
  }

  setAuthCookie(accessToken);
}

export function updateAccessToken(accessToken: string): void {
  tokenState.accessToken = accessToken;

  if (typeof window !== 'undefined') {
    const raw = sessionStorage.getItem(STORAGE_KEY);
    const parsed = raw ? (JSON.parse(raw) as TokenState) : { refreshToken: tokenState.refreshToken };
    sessionStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({
        accessToken,
        refreshToken: parsed.refreshToken ?? tokenState.refreshToken,
      }),
    );
  }

  setAuthCookie(accessToken);
}

export function clearTokens(): void {
  tokenState.accessToken = null;
  tokenState.refreshToken = null;

  if (typeof window !== 'undefined') {
    sessionStorage.removeItem(STORAGE_KEY);
  }

  setAuthCookie(null);
}

export function getAccessToken(): string | null {
  return tokenState.accessToken;
}

export function getRefreshToken(): string | null {
  return tokenState.refreshToken;
}
