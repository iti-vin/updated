import { LocationItems, LocationValues } from "@shared/api/lookups/location";
import { create } from "zustand";

export interface LocationListStore {
  selectedRecords: LocationItems[];
  setSelectedRecords: (selectedRecords: LocationItems[]) => void;
}

export const useLocationListStore = create<LocationListStore>((set) => ({
  selectedRecords: [LocationValues],
  setSelectedRecords: (records: LocationItems[]) => set({ selectedRecords: records }),
}));
