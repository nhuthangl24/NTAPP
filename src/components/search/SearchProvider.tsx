"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";
import { AnimatePresence } from "framer-motion";
import { SearchCommandModal } from "./SearchCommandModal";

interface SearchContextValue {
  isOpen: boolean;
  initialQuery: string;
  openSearch: (query?: string) => void;
  closeSearch: () => void;
}

const SearchContext = createContext<SearchContextValue | null>(null);

export function SearchProvider({ children }: { children: ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);
  const [initialQuery, setInitialQuery] = useState("");
  const [sessionId, setSessionId] = useState(0);

  const openSearch = useCallback((query = "") => {
    setInitialQuery(query);
    setSessionId((prev) => prev + 1);
    setIsOpen(true);
  }, []);

  const closeSearch = useCallback(() => {
    setIsOpen(false);
  }, []);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setIsOpen((prev) => {
          if (!prev) {
            setInitialQuery("");
            setSessionId((s) => s + 1);
          }
          return !prev;
        });
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  return (
    <SearchContext.Provider
      value={{ isOpen, initialQuery, openSearch, closeSearch }}
    >
      {children}
      <AnimatePresence>
        {isOpen ? (
          <SearchCommandModal
            key={sessionId}
            initialQuery={initialQuery}
            onClose={closeSearch}
          />
        ) : null}
      </AnimatePresence>
    </SearchContext.Provider>
  );
}

export function useSearchModal(): SearchContextValue {
  const ctx = useContext(SearchContext);
  if (!ctx) {
    throw new Error("useSearchModal must be used inside SearchProvider");
  }
  return ctx;
}
