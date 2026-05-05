/**
 * @version    HRDotNet(v.2.0.0)
 * @author     Hersvin Fred De La Cruz Labastida
 */

import dayjs from "dayjs";
import { create } from "zustand";

import { EventInput } from "@fullcalendar/core";
import { TeamCalendarItems, TeamMemberData, TeamMemberDataValues } from "../assets/types";

interface CalendarStoreI {
  date: string;

  setDate: (date: string) => void;
  calendarEvents: EventInput[];
  setCalendarEvents: (events: EventInput[]) => void;

  teamCalendarEvents: EventInput[];
  setTeamCalendarEvents: (events: EventInput[]) => void;

  teamMembers: TeamCalendarItems[];
  setTeamMembers(teamMembers: TeamCalendarItems[]): void;
  type: string;
  setType(type: string): void;
  loading: boolean;
  setLoading(load: boolean): void;
  dialog: string;
  setDialog(dialog: string): void;
  source: { id: number; name: string };
  setSource(data: { id: number; name: string }): void;

  isRestDayShow: boolean;
  setIsRestDayShow(show: boolean): void;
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

  drawer: boolean;
  setDrawer(show: boolean): void;

  teamMemberData: TeamMemberData;
  setTeamMemberData(data: TeamMemberData): void;
}

export const useCalendarStore = create<CalendarStoreI>((set) => ({
  date: dayjs().format("YYYYMMDD"),
  setDate: (date: string) => set({ date: date }),
  calendarEvents: [],
  setCalendarEvents: (events) => set({ calendarEvents: events }),
  teamCalendarEvents: [],
  setTeamCalendarEvents: (events: EventInput[]) => set({ teamCalendarEvents: events }),
  teamMembers: [],
  setTeamMembers: (team) => set({ teamMembers: team }),
  type: "",
  setType: (type: string) => set({ type: type }),
  loading: false,
  setLoading: (load: boolean) => set({ loading: load }),
  dialog: "",
  setDialog: (dialog: string) => set({ dialog: dialog }),
  source: { id: 0, name: "" },
  setSource: (data: { id: number; name: string }) => set({ source: data }),

  isRestDayShow: true,
  setIsRestDayShow: (show: boolean) => set({ isRestDayShow: show }),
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

  drawer: false,
  setDrawer: (drawer: boolean) => set({ drawer: drawer }),

  teamMemberData: TeamMemberDataValues,
  setTeamMemberData: (data: TeamMemberData) => set({ teamMemberData: data }),
}));
