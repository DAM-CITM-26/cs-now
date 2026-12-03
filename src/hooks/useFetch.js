import { useState, useEffect } from "react";

export function useFetch(url) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [retryCount, setRetryCount] = useState(0);

  const refetch = () => {
    setRetryCount((prev) => prev + 1);
    console.log("Reintentando petición...");
  };

  useEffect(() => {
    if (!url) return;

    const controller = new AbortController();

    // Reseteamos estados al iniciar o reintentar
    setLoading(true);
    setError(null);

    fetch(url, {
      signal: controller.signal,
      headers: {
        Accept: "application/json",
        // Ya no enviamos Authorization aquí: el Cloudflare Worker lo gestiona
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
  }, [url, retryCount]); // Quitamos token de las dependencias

  return { data, loading, error, refetch };
}
