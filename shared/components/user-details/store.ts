import { create } from "zustand";

interface Props {
  isEditInformation: boolean;
  setIsEditInformation: (b: boolean) => void;
  openDiscardEditInformation: string;
  setDiscardEditInformation: (s: string) => void;
}

export const useEmployeeProfileStore = create<Props>((set) => ({
  isEditInformation: false,
  setIsEditInformation: (b: boolean) => set({ isEditInformation: b }),
  openDiscardEditInformation: "",
  setDiscardEditInformation: (s: string) => set({ openDiscardEditInformation: s }),
}));
