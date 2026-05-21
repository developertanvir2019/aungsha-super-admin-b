import {
  BaseQueryFn,
  FetchArgs,
  fetchBaseQuery,
  FetchBaseQueryError,
} from '@reduxjs/toolkit/query/react';
import {
  clearTokens,
  getAccessToken,
  getRefreshToken,
  setTokens,
  updateAccessToken,
} from '@/lib/api-client';

const apiBaseUrl = (process.env.NEXT_PUBLIC_API_BASE_URL ?? '').replace(/\/+$/, '');
const apiVersion = (process.env.NEXT_PUBLIC_API_VERSION ?? '').replace(/^\/+/, '');
const isProxyBase = apiBaseUrl.startsWith('/api/proxy');
const resolvedBaseUrl = isProxyBase ? apiBaseUrl : `${apiBaseUrl}/${apiVersion}`;

const rawBaseQuery = fetchBaseQuery({
  baseUrl: resolvedBaseUrl,
  timeout: 15000,
  prepareHeaders: (headers) => {
    const token = getAccessToken();
    if (token) {
      headers.set('Authorization', `Bearer ${token}`);
    }
    return headers;
  },
});

let refreshPromise: Promise<unknown> | null = null;

export const baseQueryWithReauth: BaseQueryFn<
  string | FetchArgs,
  unknown,
  FetchBaseQueryError
> = async (args, api, extraOptions) => {
  let result = await rawBaseQuery(args, api, extraOptions);

  if (result.error?.status !== 401) {
    return result;
  }

  const refreshToken = getRefreshToken();
  if (!refreshToken) {
    clearTokens();
    return result;
  }

  if (!refreshPromise) {
    refreshPromise = Promise.resolve(
      rawBaseQuery(
        {
          url: '/auth/refresh',
          method: 'POST',
          body: { refreshToken },
        },
        api,
        extraOptions,
      ),
    ).finally(() => {
      refreshPromise = null;
    });
  }

  const refreshResult = (await refreshPromise) as {
    data?: {
      accessToken: string;
      refreshToken?: string;
    };
  } & {
    error?: FetchBaseQueryError;
  };

  if (refreshResult.data?.accessToken) {
    updateAccessToken(refreshResult.data.accessToken);
    if (refreshResult.data.refreshToken) {
      setTokens(refreshResult.data.accessToken, refreshResult.data.refreshToken);
    }
    result = await rawBaseQuery(args, api, extraOptions);
    return result;
  }

  clearTokens();
  return result;
};
