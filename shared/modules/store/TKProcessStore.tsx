import { TKProcessListItems, TKProcessListItemsValue } from "@shared/api/lookups/tkProcessList";
import { create } from "zustand";

export interface TKProcessListProps {
  id: number;
  code?: string;
  name: string;
}

export const TKProcessListPropsValue: TKProcessListProps = {
  id: 0,
  code: "",
  name: "",
};

export interface TKProcessListInterface {
  selectedTKProcessListRecord: TKProcessListItems[];
  setSelectedTKProcessListRecord: (selectedTKProcessListRecord: TKProcessListItems[]) => void;

  tkProcess: TKProcessListProps;
  setTKProcess: (tkProcess: TKProcessListProps) => void;
}

export const useTKProcessListStore = create<TKProcessListInterface>((set) => ({
  selectedTKProcessListRecord: [TKProcessListItemsValue],
  setSelectedTKProcessListRecord: (records: TKProcessListItems[]) => set({ selectedTKProcessListRecord: records }),

  tkProcess: TKProcessListPropsValue,
  setTKProcess: (tkProcess: TKProcessListProps) => set({ tkProcess: tkProcess }),
}));
