import { useEffect, useState } from 'react';

export default function useFetch(url) {
  const [state, setState] = useState({});

  useEffect(() => {
    const controller = new AbortController();
    fetch(url, { signal: controller.signal })
      .then((res) => {
        if (!res.ok) throw new Error(res.status);
        return res.json();
      })
      .then((data) => setState({ url, data }))
      .catch((err) => {
        if (err.name !== 'AbortError') setState({ url, error: true });
      });
    return () => controller.abort();
  }, [url]);

  const done = state.url === url;
  return { data: done ? state.data : undefined, error: done && state.error, loading: !done };
}
