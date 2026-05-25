import { useEffect, useState } from 'react';

export function useFetch<T>(url: string) {
  const [dados, setDados] = useState<T | null>(null);
  const [loading, setLoading] = useState(false);
  const [erro, setErro] = useState<string | null>(null);

  useEffect(() => {
    if (!url) {
      setDados(null);
      return;
    }
    const controller = new AbortController();

    async function buscar() {
      setLoading(true);
      setErro(null);
      try {
        const res = await fetch(url, { signal: controller.signal });
        if (!res.ok) {
          throw new Error(`Erro ${res.status}`);
        }
        const json = await res.json();
        setDados(json);
      } catch (e) {
        if (e instanceof Error && e.name !== 'AbortError') {
          setErro(e.message);
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    buscar();
    return () => controller.abort();
  }, [url]);

  return { dados, loading, erro };
}