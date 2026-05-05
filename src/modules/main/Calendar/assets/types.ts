/**
 * @version    HRDotNet(v.2.0.0)
 * @author     Hersvin Fred De La Cruz Labastida
 */
import { DateRangeType, LookUpResponse } from "@shared/assets/types/Global";

export interface CalendarInterface {
  id: number;
  code: string;
  name: string;
  companyId: number;
  branchId: number;
  departmentId: number;
  calendarDates: CalendarDates[];
  dateTransaction: string;
}

export interface CalendarDates {
  date: string;
  entries: Entries[];
}

interface Entries {
  sourceId: number;
  documentNo: string;
  dateTimeRange: DateRangeType;
  filingStatus: LookUpResponse;
  source: string;
  isRestDay: true;
}

export interface OvertimeResponse extends Response {
  items: OvertimeItems[];
}
export interface OvertimeItems<T = unknown> {
  filing: Filings & T;
  id: number;
  code: string;
  name: string;
  companyId: number;
  branchId: number;
  departmentId: number;
  dateTransaction: string;
}
interface Filings {
  id: number;
  guid: string;
  documentNo: string;
  reason: string;
  fileAttachment: string;
  filingStatus: { id: number; name: string };
}

export interface GeneralInfoI {
  // OFFICIAL BUSINESS
  OB: Filings & {
    dateRange: {
      dateFrom: string;
      dateTo: string;
    };
    timeRange: {
      timeIn: string;
      timeOut: string;
    };
    location: {
      id: number;
      name: string;
      locationBranchId: number;
      locationBranch: string;
    };
  };
  // OVERTIME
  OT: Filings & OTOFFI;
  // OFFSET
  OFF: Filings &
    OTOFFI & {
      totalCredits: number;
      usedCredits: number;
      currentCredits: number;
    };
  // CHANGE OF SCHEDULE
  COS: Filings & {
    dateFiled: { dateFrom: string; dateTo: string };
    requested: {
      id: number;
      name: string;
      isRestDay: boolean;
    };
  };
  // LEAVE
  LV: Filings & {
    dateFiled: { dateFrom: string; dateTo: string };
    leaveParameter: {
      id: number;
      name: string;
    };
    leaveOption: { id: number; name: string; type: string; amount: string };
    numberOfDays: number;
  };
  // MISSED LOG
  ML: Filings & {
    timeInOut: string;
    dateFiled: string | null;
    logType: { id: number; name: string };
  };
  // COMPENSATORY TIME OFF
  //   cto: {};
}

interface OTOFFI {
  actual: {
    dateFrom: string;
    dateTo: string;
  };
  requested: {
    dateFrom: string;
    dateTo: string;
  };
  dateFiled: string;

  shiftSchedule: {
    id: number;
    name: string;
    date: string;
    timeIn: string;
    timeOut: string;
    breakTimeIn: string;
    breakTimeOut: string;
    isPremium: boolean;
  };
  numberOfHours: number;
}

export interface TeamCalendarResponse {
  items: TeamCalendarItems[];
  total: number;
}

export interface TeamCalendarItems {
  id: number;
  code: string;
  name: string;
  companyId: number;
  branchId: number;
  departmentId: number;
  currentDate: {
    year: number;
    month: number;
    day: number;
    dayOfWeek: number;
    dayOfYear: number;
    dayNumber: number;
  };
  position: {
    id: number;
    name: string;
  };
  photo: string;
  isPresent: true;
}

export const TeamCalendarItemsValues: TeamCalendarItems = {
  id: 0,
  code: "",
  name: "",
  companyId: 0,
  branchId: 0,
  departmentId: 0,
  currentDate: {
    year: 0,
    month: 0,
    day: 0,
    dayOfWeek: 0,
    dayOfYear: 0,
    dayNumber: 0,
  },
  position: {
    id: 0,
    name: "",
  },
  photo: "",
  isPresent: true,
};

export interface TeamMemberData {
  date: string;
  member: {
    id: number;
    code: string;
    name: string;
    companyId: number;
    branchId: number;
    departmentId: number;
  };
}

export const TeamMemberDataValues: TeamMemberData = {
  date: "",
  member: {
    id: 0,
    code: "",
    name: "",
    companyId: 0,
    branchId: 0,
    departmentId: 0,
  },
};

export interface TeamCalendarByDate {
  id: number;
  code: string;
  name: string;
  companyId: number;
  branchId: number;
  departmentId: number;
  calendarDate: {
    date: string;
    schedule: {
      documentNo: string;
      dateTimeRange: {
        dateFrom: string;
        dateTo: string;
      };
      filingStatus: {
        id: number;
        name: string;
      };
      source: string;
      isRestDay: true;
    };
    leave: [
      {
        documentNo: string;
        dateTimeRange: {
          dateFrom: string;
          dateTo: string;
        };
        filingStatus: {
          id: number;
          name: string;
        };
        source: string;
        isRestDay: true;
      }
    ];
    timesheet: [
      {
        documentNo: string;
        dateTimeRange: {
          dateFrom: string;
          dateTo: string;
        };
        filingStatus: {
          id: number;
          name: string;
        };
        source: string;
        isRestDay: true;
      }
    ];
  };
  dateTransaction: string;
}

export interface TeamMemberCalendar {
  date: string;
  memberId: number;
  companyId: number;
  branchId: number;
  departmentId: number;
}

export const teamMemberCalendarValues: TeamMemberCalendar = {
  date: "",
  memberId: 0,
  companyId: 0,
  branchId: 0,
  departmentId: 0,
};
