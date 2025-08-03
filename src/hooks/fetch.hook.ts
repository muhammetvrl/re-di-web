/* eslint-disable @typescript-eslint/no-explicit-any */

import { useCallback, useMemo } from 'react';
import {
  useFetch as useBaseFetch,
  type QueryType,
  type BodyType,
  type RequestType,
  type ParamType,
} from '@thalesrc/react-utils/hooks/fetch/fetch.hook';
import { tryCatch } from '@thalesrc/js-utils/promise/try-catch';
import { useAuthenticationContext } from '../contexts/Authentication.context';
const BASE_API_URL = import.meta.env.VITE_BASE_API_URL;

export type Domains = 'base';

const DOMAIN_MAP: Record<Domains, string> = {
  base: BASE_API_URL,
};

export function useFetch<
  Res,
  ReqBody extends BodyType = undefined,
  ReqParams extends ParamType = undefined,
  ReqQuery extends QueryType = undefined,
>(
  domain: Domains,
  path: string,
  requestOptions: RequestType<Res, ReqBody, ReqParams, ReqQuery> = {},
  deps: any[] = [],
) {
  const { token, refreshTokens } = useAuthenticationContext();
  const baseUrl = DOMAIN_MAP[domain];
  const headers = useMemo(() => {
    const _headers = new Headers(requestOptions?.headers ?? {});

    _headers.append('Authorization', `Bearer ${token}`);

    return _headers;
  }, [requestOptions?.headers, token]);

  const fetcher = useBaseFetch<Res, ReqBody, ReqParams, ReqQuery>(
    `${baseUrl}/${path}`,
    { ...requestOptions, headers },
    [headers, ...deps],
  );

  return useCallback(
    async (req: RequestType<Res, ReqBody, ReqParams, ReqQuery>) => {
      const [err, result] = await tryCatch<Res, Response>(fetcher(req));

      if (err) {
        if (![401, 403].includes(err.status)) throw err;

        const [refreshTokenErr, newToken] = await tryCatch(refreshTokens());

        if (refreshTokenErr) throw err.json();

        const newHeaders = new Headers(req.headers);
        newHeaders.set('Authorization', `Bearer ${newToken}`);

        const [refreshedErr, refreshedResult] = await tryCatch<Res, Response>(
          fetcher({ ...req, headers: newHeaders }),
        );

        if (refreshedErr) throw refreshedErr.json();

        return refreshedResult;
      }

      return result;
    },
    [fetcher, refreshTokens],
  );
}
