import { useEffect, useRef, useState } from "react";

interface FetchingTime {
  deps: unknown[];
  isFetching: boolean;
  data?: unknown;
}

export function useFetchingTime({ deps, isFetching, data }: FetchingTime) {
  const startTimeRef = useRef<number>(0);
  const [elapsed, setElapsed] = useState(0);

  useEffect(() => {
    startTimeRef.current = performance.now();
  }, deps);

  useEffect(() => {
    if (isFetching) {
      startTimeRef.current = performance.now();
      setElapsed(0);
    }
  }, [isFetching]);

  useEffect(() => {
    if (!isFetching && data) {
      const end = performance.now();
      setElapsed((end - startTimeRef.current) / 1000);
    }
  }, [isFetching, data]);

  return elapsed;
}
