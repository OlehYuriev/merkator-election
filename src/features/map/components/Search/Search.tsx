import { useCallback, useRef, useState } from "react";

import { getResultTitle } from "./utils/getResultTitle";
import { getResultDescription } from "./utils/getResultDescription";
import styles from "./Search.module.css";

import type { SearchMapObject } from "@/shared/types/map";
import { Autocomplete } from "@/shared/ui/Autocomplete";
import { useSearch } from "@/shared/hooks/useSearch";
import { useClickOutside } from "@/shared/hooks/useClickOutside";

type SearchProps = {
  onSelect: (result: SearchMapObject) => void;
  hasSidebar: boolean;
};

const Search = ({ onSelect, hasSidebar }: SearchProps) => {
  const { query, setQuery, results, isLoading, error, clearResults } =
    useSearch();

  const searchRef = useRef<HTMLDivElement>(null);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

  const handleSelect = (result: SearchMapObject) => {
    onSelect?.(result);
    // clearResults();
    setIsDropdownOpen(false);
  };

  const hasQuery = query.trim().length > 0;
  const shouldShowDropdown =
    hasQuery &&
    isDropdownOpen &&
    (isLoading || Boolean(error) || results.length > 0);

  const handleOutsideClick = useCallback(() => {
    setIsDropdownOpen(false);
  }, []);

  useClickOutside(searchRef, handleOutsideClick);
  return (
    <section
      ref={searchRef}
      className={`map-search ${styles.searchContainer} ${
        hasSidebar ? styles.withSidebar : styles.centered
      }`}
    >
      <Autocomplete
        size="lg"
        variant="search"
        hasQuery={hasQuery}
        onClose={() => {
          setQuery("");
          clearResults();
          setIsDropdownOpen(false);
        }}
        onChange={(event) => setQuery(event)}
        value={query}
        onFocus={() => setIsDropdownOpen(true)}
        isOpenDropdown={shouldShowDropdown}
        isLoading={isLoading}
        error={Boolean(error)}
        results={results}
        onSelect={(result) => handleSelect(result)}
        getKey={(item) => item.osm_id}
        placeholder="Пошук на карті..."
        renderItem={(item) => {
          const title = getResultTitle(item);
          const description = getResultDescription(item);

          return (
            <>
              <span className={styles.title}>{title}</span>

              {description && (
                <span className={styles.description}>{description}</span>
              )}
            </>
          );
        }}
      />
    </section>
  );
};

export default Search;
