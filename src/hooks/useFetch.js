import { useState, useEffect } from "react";

export function useFetch(url) {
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

    const headers = {
      "x-api-key":
        "cito_abf2b46d29c13f871a0b52d6533b836abfc2dd1a7d947ef1a68860a51d8880f9",
    };

    fetch(url, {
      signal: controller.signal,
      headers,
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
  }, [url, retryCount]);

  return { data, loading, error, refetch };
}
