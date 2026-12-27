import Fuse, { type IFuseOptions } from "fuse.js";
import { useMemo } from "react";
export function useMatches<T>(
  data: readonly T[],
  query: string,
  options?: IFuseOptions<T>,
  limit = 50,
) {
  const engine = useMemo(
    () => new Fuse(data, { includeScore: true, threshold: 0.4, ...options }),
    [data, options],
  );
  return useMemo(
    () =>
      query.trim()
        ? engine.search(query.trim(), { limit })
        : data
            .slice(0, limit)
            .map((item, refIndex) => ({ item, refIndex, score: 0 })),
    [engine, data, query, limit],
  );
}
