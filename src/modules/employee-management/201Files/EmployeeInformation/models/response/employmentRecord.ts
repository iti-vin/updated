import { LookUpResponse, LookUpResponseValues } from "@shared/assets/types/Global";

export interface EmploymentRecordResponse {
  id: number;
  guid: string;
  code: string;
  recordInformation: RecordInformation;
  requirements: Requirements;
}

interface Schedule extends LookUpResponse {
  shiftType: LookUpResponse;
  shiftHours: number;
  timeIn: string;
  timeOut: string;
  breakIn: string;
  breakOut: string;
  isRestDay: boolean;
}

const scheduleValues: Schedule = {
  shiftType: LookUpResponseValues,
  shiftHours: 0,
  timeIn: "",
  timeOut: "",
  breakIn: "",
  breakOut: "",
  isRestDay: false,
  ...LookUpResponseValues,
};

interface ScheduleInformation {
  dayOfWeek: number;
  day: string;
  schedule: Schedule;
}

const scheduleInformationValues: ScheduleInformation = {
  dayOfWeek: 0,
  day: "",
  schedule: scheduleValues,
};

interface TimeOption extends LookUpResponse {
  frequency: LookUpResponse;
  minutes: number;
  isPerDay: boolean;
}

const timeOptionValues: TimeOption = {
  frequency: LookUpResponseValues,
  minutes: 0,
  isPerDay: false,
  ...LookUpResponseValues,
};

interface TimekeepingInformation {
  timeOption: TimeOption;
  scheduleInformation: ScheduleInformation[];
}

const timekeepingInformationValues: TimekeepingInformation = {
  timeOption: timeOptionValues,
  scheduleInformation: [scheduleInformationValues],
};

interface SalaryInformation {
  monthly: number;
  daily: number;
  hourly: number;
  currency: LookUpResponse;
}

const salaryInformationValues: SalaryInformation = {
  monthly: 0,
  daily: 0,
  hourly: 0,
  currency: LookUpResponseValues,
};

interface BankAccountType extends LookUpResponse {
  type: string;
  accountNo: string;
}

const bankAccountTypeValues: BankAccountType = {
  type: "",
  accountNo: "",
  ...LookUpResponseValues,
};

interface PayrollInformation {
  isHoldSalary: boolean;
  isMinimumWageEarner: boolean;
  paymentScheme: LookUpResponse;
  paymentFrequency: LookUpResponse;
  payrollParameter: LookUpResponse;
  payrollGroup: LookUpResponse;
  paymentMode: LookUpResponse;
  bank: LookUpResponse;
  bankAccountType: BankAccountType;
  taxExemption: LookUpResponse;
  salaryInformation: SalaryInformation;
}

const payrollInformationValues: PayrollInformation = {
  isHoldSalary: false,
  isMinimumWageEarner: false,
  paymentScheme: LookUpResponseValues,
  paymentFrequency: LookUpResponseValues,
  payrollParameter: LookUpResponseValues,
  payrollGroup: LookUpResponseValues,
  paymentMode: LookUpResponseValues,
  bank: LookUpResponseValues,
  bankAccountType: bankAccountTypeValues,
  taxExemption: LookUpResponseValues,
  salaryInformation: salaryInformationValues,
};

interface Company extends LookUpResponse {
  email: string;
  branch: LookUpResponse;
  division: LookUpResponse;
  department: LookUpResponse;
  designation: LookUpResponse;
  section: LookUpResponse;
  position: LookUpResponse;
}

const companyValues: Company = {
  email: "",
  branch: LookUpResponseValues,
  division: LookUpResponseValues,
  department: LookUpResponseValues,
  designation: LookUpResponseValues,
  section: LookUpResponseValues,
  position: LookUpResponseValues,
  ...LookUpResponseValues,
};

interface WorkInformation {
  accessNo: string;
  dateRegularize: string;
  dateStart: string;
  dateEnd: string;
  isRequiredToLog: boolean;
  employmentStatus: LookUpResponse;
  employerType: LookUpResponse;
  union: LookUpResponse;
  company: Company;
  payrollInformation: PayrollInformation;
  timekeepingInformation: TimekeepingInformation;
}

const workInformationValues: WorkInformation = {
  accessNo: "",
  dateRegularize: "",
  dateStart: "",
  dateEnd: "",
  isRequiredToLog: false,
  employmentStatus: LookUpResponseValues,
  employerType: LookUpResponseValues,
  union: LookUpResponseValues,
  company: companyValues,
  payrollInformation: payrollInformationValues,
  timekeepingInformation: timekeepingInformationValues,
};

interface RecordInformation {
  workInformation: WorkInformation;
  otherInformation: [];
  member: [];
}

const recordInformationValues: RecordInformation = {
  workInformation: workInformationValues,
  otherInformation: [],
  member: [],
};

interface Requirements {
  fileAttachment: string;
}

const requirementValues: Requirements = {
  fileAttachment: "",
};

export const employmentRecordValues: EmploymentRecordResponse = {
  id: 0,
  guid: "",
  code: "",
  recordInformation: recordInformationValues,
  requirements: requirementValues,
};
