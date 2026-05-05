import { Dispatch, SetStateAction } from "react";

export const useFilterUtils = <T extends Record<string, any>>(storedFilters: T, setStoredFilters: Dispatch<SetStateAction<T>>) => {
  const clearFilter = (label: keyof T) => {
    setStoredFilters((prev) => ({
      ...prev,
      ...storedFilters,
      [label]: undefined,
    }));
  };

  const clearDateRange = (dateField: keyof T, dateFrom: keyof T, dateTo: keyof T) => {
    setStoredFilters((prev) => ({
      ...prev,
      [dateField]: undefined,
      [dateFrom]: undefined,
      [dateTo]: undefined,
    }));
  };

  return { clearFilter, clearDateRange };
};
