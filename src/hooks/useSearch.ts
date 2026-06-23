import { useCallback, useEffect, useState } from "react";

import { searchMapObjects } from "../api/searchApi";
import type { SearchMapObject } from "../types/map";

export const useSearch = () => {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<SearchMapObject[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<Error | null>(null);

  const clearResults = useCallback(() => {
    setResults([]);
    setError(null);
  }, []);

  const handleSetQuery = useCallback(
    (value: string) => {
      setQuery(value);

      if (value.trim().length < 2) {
        clearResults();
        setIsLoading(false);
      } else {
        setIsLoading(true);
      }
    },
    [clearResults],
  );

  useEffect(() => {
    const normalizedQuery = query.trim();
    if (normalizedQuery.length < 2) return;
    const timeoutId = window.setTimeout(async () => {
      try {
        setError(null);
        const searchResults = await searchMapObjects(normalizedQuery);
        setResults(searchResults);
      } catch (err) {
        setError(err as Error);
        setResults([]);
      } finally {
        setIsLoading(false);
      }
    }, 350);

    return () => window.clearTimeout(timeoutId);
  }, [query]);

  return {
    query,
    setQuery: handleSetQuery,
    results,
    isLoading,
    error,
    clearResults,
  };
};
