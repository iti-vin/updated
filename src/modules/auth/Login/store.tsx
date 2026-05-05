import { create } from "zustand";

interface LoginStoreI {
  openAlert: boolean;
  setOpenAlert(dialog: boolean): void;

  message: string;
  setMessage(msg: string): void;
}

export const useLoginStore = create<LoginStoreI>((set) => ({ openAlert: false, setOpenAlert: (dialog: boolean) => set({ openAlert: dialog }) } as LoginStoreI));
