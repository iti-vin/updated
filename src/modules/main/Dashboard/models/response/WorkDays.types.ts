export interface IWorkDaysResponse {
  id: number;
  code: string;
  name: string;
  companyId: number;
  branchId: number;
  departmentId: number;
  workDays: IWorkDaysItem[];
}
interface IWorkDaysItem {
  date: IDate;
  dayName: string;
  hours: number;
}

interface IDate {
  year: number;
  month: number;
  day: number;
  dayOfWeek: number;
  dayOfYear: number;
  dayNumber: number;
}
