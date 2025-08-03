/* eslint-disable react-refresh/only-export-components */
import { createContext, useCallback, useContext, useMemo, useState, useEffect } from 'react';
import type { PropsWithChildren } from 'react';
import { useNavigate } from 'react-router-dom';
import { useLocalStorage } from '@thalesrc/react-utils/storage';
import { useExistingPromiseCall } from '@thalesrc/react-utils/hooks/existing-promise-call.hook';
import { useFetch } from '@thalesrc/react-utils/hooks/fetch/fetch.hook';
import { tryCatch } from '@thalesrc/js-utils/promise/try-catch';
import { defer } from '@thalesrc/js-utils/function/defer';
import { LocalStorageStores } from '../models/local-storage-stores.constant';
const BASE_API_URL = import.meta.env.VITE_BASE_API_URL;

/**
 * Login request body
 */
interface LoginRequestBody {
  username: string;
  password: string;
  rememberMe?: boolean;
}

/**
 * Authentication context type
 */
export interface AuthenticationContextType {
  token: string;
  refreshToken: string;
  loading: boolean;
  login(payload: LoginRequestBody): void;
  refreshTokens(): Promise<string>;
}

/**
 * Authentication context
 */
const AuthenticationContext = createContext<AuthenticationContextType>(null!);

/**
 * Authentication context provider component
 *
 * Keeps and provides authentication state and methods
 */
export default function AuthenticationContextProvider({ children }: PropsWithChildren<object>) {
  const [loading, setLoading] = useState<boolean>(true);
  const [token, setToken] = useLocalStorage<string | null>(LocalStorageStores.Auth, 'token', null);
  const [refreshToken, setRefreshToken] = useLocalStorage<string>(
    LocalStorageStores.Auth,
    'refreshToken',
  );
  const loginRequest = useFetch<
    { accessToken: string; refreshToken: string; forceResetPassword: boolean },
    LoginRequestBody
  >(BASE_API_URL + '/sessions', { method: 'POST' }, []);
  const refreshTokensRequest = useFetch<
    { accessToken: string; refreshToken: string },
    { refreshToken: string }
  >(BASE_API_URL + '/users/me/tokens', { method: 'POST' });
  const navigate = useNavigate();

  useEffect(() => {
    if (loading && (token === undefined || (token !== null && token !== undefined) || !!token)) {
      setLoading(false);
    }
  }, [token, loading]);

  const login = useCallback(
    async (payload: LoginRequestBody) => {
      const [error, response] = await tryCatch(loginRequest({ body: payload }));

      if (error) {
        console.error(error);
        return;
      }

      setToken(response!.accessToken);
      setRefreshToken(response!.refreshToken);
      navigate('/');
    },
    [loginRequest, setToken, setRefreshToken, navigate],
  );

  const refreshTokensFunction = useCallback(async () => {
    if (!refreshToken) {
      throw new Error('No refresh token');
    }

    const [error, response] = await tryCatch(
      refreshTokensRequest({ body: { refreshToken: refreshToken! } }),
    );

    if (error) {
      setToken('');
      setRefreshToken('');
      navigate('/login');

      throw new Error('Refresh token failed');
    }

    setToken(response!.accessToken);
    setRefreshToken(response!.refreshToken);

    await defer();

    return response!.accessToken;
  }, [refreshToken, refreshTokensRequest, setToken, setRefreshToken, navigate]);

  const refreshTokens = useExistingPromiseCall(refreshTokensFunction);

  const context = useMemo<AuthenticationContextType>(
    () => ({
      token: token!,
      refreshToken: refreshToken!,
      loading,
      login,
      refreshTokens,
    }),
    [loading, token, refreshToken, login, refreshTokens],
  );

  return (
    <AuthenticationContext.Provider value={context}>{children}</AuthenticationContext.Provider>
  );
}

/**
 * Authentication context hook
 */
export function useAuthenticationContext() {
  return useContext(AuthenticationContext);
}
