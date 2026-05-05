/**
 * @version    HRDotNet(v.2.0.0)
 * @author     Hersvin Fred De La Cruz Labastida
 */

import { create } from "zustand";

interface CosInterface {
  // Modals
  openDialog: string;
  setOpenDialog(dialog: string): void;

  openAlert: string;
  setOpenAlert(dialog: string): void;

  openDrawer: boolean;
  setOpenDrawer(drawer: boolean): void;

  // Image
  selectedImage: string | null;
  setSelectedImage: (image: string | null) => void;

  newImage: string;
  setNewImage: (image: string) => void;

  scale: number;
  pos: { x: number; y: number };
  isDragging: boolean;
  dragStart: { x: number; y: number };

  setImage: (img: string | null) => void;
  setScale: (scale: number) => void;
  setPos: (pos: { x: number; y: number }) => void;
  startDrag: (start: { x: number; y: number }) => void;
  stopDrag: () => void;
  reset: () => void;
}

export const useAccountSettingStore = create<CosInterface>((set) => ({
  openDialog: "",
  setOpenDialog: (dialog: string) => set({ openDialog: dialog }),

  openAlert: "",
  setOpenAlert: (dialog: string) => set({ openAlert: dialog }),

  openDrawer: false,
  setOpenDrawer: (drawer: boolean) => set({ openDrawer: drawer }),

  selectedImage: null,
  setSelectedImage: (image: string | null) => set({ selectedImage: image }),

  newImage: "",
  setNewImage: (image: string) => set({ newImage: image }),

  scale: 1,
  pos: { x: 0, y: 0 },
  isDragging: false,
  dragStart: { x: 0, y: 0 },

  setImage: (img) => set({ selectedImage: img }),
  setScale: (scale) => set({ scale }),
  setPos: (pos) => set({ pos }),
  startDrag: (start) => set({ isDragging: true, dragStart: start }),
  stopDrag: () => set({ isDragging: false }),
  reset: () =>
    set({
      scale: 1,
      pos: { x: 0, y: 0 },
      isDragging: false,
      selectedImage: null,
    }),
}));
