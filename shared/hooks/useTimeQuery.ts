import { useState } from "react";
import { useQuery, QueryKey, QueryFunction, UseQueryOptions, QueryFunctionContext } from "@tanstack/react-query";

type TimedQueryOptions<TData> = Omit<UseQueryOptions<TData, Error, TData, QueryKey>, "queryFn"> & {
  queryFn: QueryFunction<TData>;
};

export function useTimedQuery<TData>(options: TimedQueryOptions<TData>) {
  const [executionTime, setExecutionTime] = useState("0.000");

  const query = useQuery({
    ...options,
    queryFn: async (context: QueryFunctionContext) => {
      const start = performance.now();

      // Call the original queryFn, passing the context (which includes signal)
      const result = await options.queryFn(context);

      const end = performance.now();
      setExecutionTime(((end - start) / 1000).toFixed(3));

      return result;
    },
  });

  return { ...query, executionTime };
}
