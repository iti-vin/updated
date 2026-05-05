import { create } from "zustand";

interface Props {
  isOpenBatchUpload: boolean;
  setOpenBatchUpload: (modal: boolean) => void;
}

export const useBatchUploadStore = create<Props>((set) => ({
  isOpenBatchUpload: false,
  setOpenBatchUpload: (modal: boolean) => set({ isOpenBatchUpload: modal }),
}));
