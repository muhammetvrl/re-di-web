/* eslint-disable react-hooks/exhaustive-deps */
/* eslint-disable @typescript-eslint/no-explicit-any */

import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  type BodyType,
  type ParamType,
  type QueryType,
  type RequestType,
} from '@thalesrc/react-utils';
import { type Domains, useFetch } from './fetch.hook';

export function useAutoFetch<
  Res,
  ReqBody extends BodyType = undefined,
  ReqParams extends ParamType = undefined,
  ReqQuery extends QueryType = undefined,
>(
  domain: Domains,
  path: string,
  request: RequestType<Res, ReqBody, ReqParams, ReqQuery>,
  initialVal: Res,
  reloadDeps: any[] = [],
  deps: any[] = reloadDeps,
) {
  const [value, setValue] = useState(initialVal);
  const [loading, setLoading] = useState(true);
  const fetcher = useFetch(domain, path, request, deps);
  const load = useCallback(() => {
    setLoading(true);

    return fetcher(request)
      .then((value) => setValue(value!))
      .finally(() => setLoading(false));
  }, deps);

  useEffect(() => {
    load();
  }, reloadDeps);

  return useMemo(() => [value, loading, load] as const, [value, loading, load]);
}
