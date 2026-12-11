import { useEffect, useState } from 'react';

export function useRequest(load) {
  const [attempt, setAttempt] = useState(0);
  const [result, setResult] = useState(null);

  useEffect(() => {
    const controller = new AbortController();

    async function request() {
      try {
        const data = await load({ signal: controller.signal });
        if (!controller.signal.aborted) {
          setResult({ load, attempt, data, error: null });
        }
      } catch (error) {
        if (!controller.signal.aborted) {
          setResult({ load, attempt, data: null, error });
        }
      }
    }

    request();
    return () => controller.abort();
  }, [load, attempt]);

  const current = result?.load === load && result.attempt === attempt ? result : null;
  return {
    data: current?.data ?? null,
    error: current?.error ?? null,
    loading: !current,
    retry: () => setAttempt(count => count + 1),
  };
}
