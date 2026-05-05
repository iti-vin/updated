import dayjs from "dayjs";
import { create } from "zustand";
import { TeamMemberData, TeamMemberDataValues } from "../assets/types";

export interface TeamStore {
  date: string;
  setDate(date: string): void;

  teamMemberCalendar: TeamMemberData;
  setTeamMemberDataCalendar(data: TeamMemberData): void;

  // teamMemberCalendar: TeamMemberCalendar;
  // setTeamMemberCalendar(team: TeamMemberCalendar): void;

  dialog: boolean;
  setDialog(show: boolean): void;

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
}

export const useTeamStore = create<TeamStore>((set) => ({
  date: dayjs().format("YYYYMMDD"),
  setDate: (date: string) => set({ date: date }),
  teamMemberCalendar: TeamMemberDataValues,
  setTeamMemberDataCalendar: (data: TeamMemberData) => set({ teamMemberCalendar: data }),
  // teamMemberCalendar: teamMemberCalendarValues,
  // setTeamMemberCalendar: (team: TeamMemberCalendar) => set({ teamMemberCalendar: team }),

  dialog: false,
  setDialog: (show: boolean) => set({ dialog: show }),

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
}));
