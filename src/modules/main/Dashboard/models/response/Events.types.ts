export interface IEventResponse {
  date: string;
  holidays: IHolidays[];
  announcements: IAnnouncements[];
  celebrants: ICelebrants[];
  anniversaries: IAnniversaries[];
  eventCount: number;
}
export interface ICelebrants {
  companyId: number;
  branchId: number;
  departmentId: number;
  id: number;
  code: string;
  firstName: string;
  middleName: string;
  lastName: string;
  dateOfBirth: string;
  formalName: string;
  normalName: string;
  suffix: string;
}
export interface IAnniversaries {
  id: number;
  companyId: number;
  branchId: number;
  departmentId: number;
  employeeId: number;
  employeeCode: string;
  employeeName: string;
  date: string;
  numberOfYear: number;
}
export interface IAnnouncements {
  id: number;
  companyId: number;
  branchId: number;
  name: string;
  description: string;
  date: string;
  numberOfYear: number;
  fileAttachment: string;
  dateRange: {
    dateFrom: string;
    dateTo: string;
  };
}
export interface IHolidays {
  id: number;
  companyId: number;
  branchId: number;
  location: {
    id: number;
    name: string;
  };
  holidayType: {
    id: number;
    name: string;
  };
  description: string;
  name: string;
  date: string;
  dateRange: {
    dateFrom: string;
    dateTo: string;
  };
  fileAttachment: string;
}
