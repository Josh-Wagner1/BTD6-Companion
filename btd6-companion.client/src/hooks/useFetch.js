import { useState, useEffect } from "react";

export function useFetch(fetchFunction, initialData, enabled = true) {
    const [data, setData] = useState(initialData);
    const [error, setError] = useState(null);
    const [loading, setLoading] = useState(enabled);

    useEffect(() => {
        const controller = new AbortController();

        async function fetchData() {
            if (!enabled) {
                setData(initialData);
                setLoading(false);
                setError(null);
                return;
            }

            try {
                setLoading(true);
                setError(null);
                setData(initialData);

                const result = await fetchFunction(controller.signal);

                setData(result);

            } catch (err) {
                if (err.name !== "AbortError") {
                    setError(err.message);
                    console.error("Failed to fetch data:", err);
                }
            } finally {
                if (!controller.signal.aborted) {
                    setLoading(false);
                }
            }
        }

        fetchData();

        return () => controller.abort();

    }, [fetchFunction, initialData, enabled]);

    return { data, loading, error };
}
