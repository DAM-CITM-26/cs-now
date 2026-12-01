import { useState, useEffect } from "react";

export function useFetchToken(url, token) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [retryCount, setRetryCount] = useState(0);
  const refetch = () => {
    setRetryCount((prev) => prev + 1);
    console.log("Fetched");
  };

  useEffect(() => {
    if (!url) return;

    const controller = new AbortController();
    setLoading(true);

    fetch(url, {
      signal: controller.signal,
      headers: {
        Authorization: `Bearer ${token}`,
        Accept: "application/json",
      },
    })
      .then((response) => {
        if (!response.ok) throw new Error(`Error HTTP: ${response.status}`);
        return response.json();
      })
      .then((json) => {
        setData(json);
        setError(null);
      })
      .catch((err) => {
        if (err.name !== "AbortError") setError(err.message);
      })
      .finally(() => setLoading(false));

    return () => controller.abort();
  }, [url, token, retryCount]);

  return { data, loading, error, refetch };
}
