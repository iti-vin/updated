import { EventInput } from "@fullcalendar/core";
import dayjs from "dayjs";
import { create } from "zustand";

export interface PersonalStore {
  date: string;
  setDate: (date: string) => void;

  calendarEvents: EventInput[];
  setCalendarEvents: (events: EventInput[]) => void;
  calendarEventsByDate: EventInput[];
  setCalendarEventsByDate: (events: EventInput[]) => void;

  isRestDayShow: boolean;
  setIsRestDayShow(show: boolean): void;
  isLogShow: boolean;
  setIsLogShow(show: boolean): void;
  isShiftShow: boolean;
  setIsShiftShow(show: boolean): void;
  isHolidayShow: boolean;
  setIsHolidayShow(show: boolean): void;
  isMLShow: boolean;
  setIsMLShow(show: boolean): void;
  isLVShow: boolean;
  setIsLVShow(show: boolean): void;
  isOFFShow: boolean;
  setIsOFFShow(show: boolean): void;
  isOTShow: boolean;
  setIsOTShow(show: boolean): void;
  isCOSShow: boolean;
  setIsCOSShow(show: boolean): void;
  isCTOShow: boolean;
  setIsCTOShow(show: boolean): void;
  isOBShow: boolean;
  setIsOBShow(show: boolean): void;
}

export const usePersonalStore = create<PersonalStore>((set) => ({
  date: dayjs().format("YYYYMMDD"),
  setDate: (date: string) => set({ date: date }),

  calendarEvents: [],
  setCalendarEvents: (events) => set({ calendarEvents: events }),
  calendarEventsByDate: [],
  setCalendarEventsByDate: (events) => set({ calendarEventsByDate: events }),

  isRestDayShow: true,
  setIsRestDayShow: (show: boolean) => set({ isRestDayShow: show }),
  isLogShow: true,
  setIsLogShow: (show: boolean) => set({ isLogShow: show }),
  isShiftShow: true,
  setIsShiftShow: (show: boolean) => set({ isShiftShow: show }),
  isHolidayShow: true,
  setIsHolidayShow: (show: boolean) => set({ isHolidayShow: show }),
  isMLShow: true,
  setIsMLShow: (show: boolean) => set({ isMLShow: show }),
  isLVShow: true,
  setIsLVShow: (show: boolean) => set({ isLVShow: show }),
  isOFFShow: true,
  setIsOFFShow: (show: boolean) => set({ isOFFShow: show }),
  isOTShow: true,
  setIsOTShow: (show: boolean) => set({ isOTShow: show }),
  isCTOShow: true,
  setIsCTOShow: (show: boolean) => set({ isCTOShow: show }),
  isCOSShow: true,
  setIsCOSShow: (show: boolean) => set({ isCOSShow: show }),
  isOBShow: true,
  setIsOBShow: (show: boolean) => set({ isOBShow: show }),
}));
