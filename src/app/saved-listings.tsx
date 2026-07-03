import { createContext, ReactNode, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { savedListingIds } from "./data/listings";

const STORAGE_KEY = "321sold:saved-listings:v1";

type SavedListingsContextValue = {
  savedIds: string[];
  isSaved: (listingId: string) => boolean;
  toggleSaved: (listingId: string) => void;
  clearSaved: () => void;
};

const SavedListingsContext = createContext<SavedListingsContextValue | null>(null);

function readSavedIds() {
  if (typeof window === "undefined") return savedListingIds;

  try {
    const stored = window.localStorage.getItem(STORAGE_KEY);
    if (!stored) return savedListingIds;

    const parsed: unknown = JSON.parse(stored);
    return Array.isArray(parsed) && parsed.every((id) => typeof id === "string")
      ? parsed
      : savedListingIds;
  } catch {
    return savedListingIds;
  }
}

export function SavedListingsProvider({ children }: { children: ReactNode }) {
  const [savedIds, setSavedIds] = useState<string[]>(readSavedIds);
  const savedIdSet = useMemo(() => new Set(savedIds), [savedIds]);

  useEffect(() => {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(savedIds));
  }, [savedIds]);

  const isSaved = useCallback((listingId: string) => savedIdSet.has(listingId), [savedIdSet]);

  const toggleSaved = useCallback((listingId: string) => {
    setSavedIds((current) =>
      current.includes(listingId)
        ? current.filter((id) => id !== listingId)
        : [...current, listingId],
    );
  }, []);

  const clearSaved = useCallback(() => setSavedIds([]), []);

  const value = useMemo(
    () => ({ savedIds, isSaved, toggleSaved, clearSaved }),
    [clearSaved, isSaved, savedIds, toggleSaved],
  );

  return <SavedListingsContext.Provider value={value}>{children}</SavedListingsContext.Provider>;
}

export function useSavedListings() {
  const value = useContext(SavedListingsContext);
  if (!value) throw new Error("useSavedListings must be used inside SavedListingsProvider");
  return value;
}
