import apiService from "@/services/http";
import { LookUpResponse, LookUpResponseValues } from "@shared/assets/types/Global";
import { EMP_RECORDS_WORK_INFORMATION_URL } from "./urls";

export interface EmpRecordWorkInfoResponse {
  id: number;
  guid: string;
  code: string;
  personalInformation: PersonalInformation;
  address: Address;
  identification: Identification;
  contact: Contact;
  workInformation: WorkInformation;
  requirements: Requirements;
  educationalAttainments: [];
  employmentHistory: [];
  otherInformation: [];
  member: [];
}

interface FamilyInformation {
  spouseName: string;
  spouseBirthDate: string;
  spouseOccupation: string;
  spouseEmployer: string;
  fatherName: string;
  fatherBirthDate: string;
  fatherOccupation: string;
  motherName: string;
  motherBirthDate: string;
  motherOccupation: string;
}

const familyInformationValues: FamilyInformation = {
  spouseName: "",
  spouseBirthDate: "",
  spouseOccupation: "",
  spouseEmployer: "",
  fatherName: "",
  fatherBirthDate: "",
  fatherOccupation: "",
  motherName: "",
  motherBirthDate: "",
  motherOccupation: "",
};

interface Name {
  lastName: string;
  firstName: string;
  middleName: string;
  suffix: string;
  formalName: string;
  normalName: string;
}

const NameValues: Name = {
  lastName: "",
  firstName: "",
  middleName: "",
  suffix: "",
  formalName: "",
  normalName: "",
};

interface Identification {
  sssNo: string;
  hdmfNo: string;
  phicNo: string;
  tinNo: string;
  driversLicenseNo: string;
  gsisNo: string;
  passportNo: string;
}

interface Address {
  home: string;
  homeZipCode: string;
  provincial: string;
  provincialZipCode: string;
}

const addressValues: Address = {
  home: "",
  homeZipCode: "",
  provincial: "",
  provincialZipCode: "",
};

const identificationValues: Identification = {
  sssNo: "",
  hdmfNo: "",
  phicNo: "",
  tinNo: "",
  driversLicenseNo: "",
  gsisNo: "",
  passportNo: "",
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

const CompanyValues: Company = {
  email: "",
  branch: LookUpResponseValues,
  division: LookUpResponseValues,
  department: LookUpResponseValues,
  designation: LookUpResponseValues,
  section: LookUpResponseValues,
  position: LookUpResponseValues,
  ...LookUpResponseValues,
};

interface BankAccountType extends LookUpResponse {
  type: string;
  accountNo: string;
}

const BankAccountTypeValues: BankAccountType = {
  type: "",
  accountNo: "",
  ...LookUpResponseValues,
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

interface TimekeepingInformation {
  timeOption: TimeOption;
  scheduleInformation: ScheduleInformation[];
}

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

interface Requirements {
  fileAttachment: string;
}

const requirementValues: Requirements = {
  fileAttachment: "",
};

interface Schedule extends LookUpResponse {
  shiftType: LookUpResponse;
  timeIn: string;
  timeOut: string;
  breakIn: string;
  breakOut: string;
  isRestDay: boolean;
}

const scheduleValues: Schedule = {
  shiftType: LookUpResponseValues,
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

const ScheduleInformationValues: ScheduleInformation = {
  dayOfWeek: 0,
  day: "",
  schedule: scheduleValues,
};

const timekeepingInformationValues: TimekeepingInformation = {
  timeOption: timeOptionValues,
  scheduleInformation: [ScheduleInformationValues],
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

const PayrollInformationValues: PayrollInformation = {
  isHoldSalary: false,
  isMinimumWageEarner: false,
  paymentScheme: LookUpResponseValues,
  paymentFrequency: LookUpResponseValues,
  payrollParameter: LookUpResponseValues,
  payrollGroup: LookUpResponseValues,
  paymentMode: LookUpResponseValues,
  bank: LookUpResponseValues,
  bankAccountType: BankAccountTypeValues,
  taxExemption: LookUpResponseValues,
  salaryInformation: salaryInformationValues,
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

const WorkInformationValues: WorkInformation = {
  accessNo: "",
  dateRegularize: "",
  dateStart: "",
  dateEnd: "",
  isRequiredToLog: false,
  employmentStatus: LookUpResponseValues,
  employerType: LookUpResponseValues,
  union: LookUpResponseValues,
  company: CompanyValues,
  payrollInformation: PayrollInformationValues,
  timekeepingInformation: timekeepingInformationValues,
};

interface Contact {
  email: string;
  telephoneNo: string;
  contactNo: string;
  mobileNo: string;
  homePhoneNo: string;
  provincialPhoneNo: string;
}

const contactValues: Contact = {
  email: "",
  telephoneNo: "",
  contactNo: "",
  mobileNo: "",
  homePhoneNo: "",
  provincialPhoneNo: "",
};

interface PersonalInformation {
  nationality: LookUpResponse;
  citizenship: LookUpResponse;
  bloodType: LookUpResponse;
  civilStatus: LookUpResponse;
  religion: LookUpResponse;
  gender: LookUpResponse;
  weight: number;
  height: number;
  familyInformation: FamilyInformation;
  contactPersons: [];
  dependents: [];
  name: Name;
  birthDate: string;
  birthPlace: string;
  emailAddress: string;
  photo: string;
}

const personalInformationValues: PersonalInformation = {
  nationality: LookUpResponseValues,
  citizenship: LookUpResponseValues,
  bloodType: LookUpResponseValues,
  civilStatus: LookUpResponseValues,
  religion: LookUpResponseValues,
  gender: LookUpResponseValues,
  weight: 0,
  height: 0,
  familyInformation: familyInformationValues,
  contactPersons: [],
  dependents: [],
  name: NameValues,
  birthDate: "",
  birthPlace: "",
  emailAddress: "",
  photo: "",
};

export const EmpRecordWorkInfoValues: EmpRecordWorkInfoResponse = {
  id: 0,
  guid: "",
  code: "",
  personalInformation: personalInformationValues,
  address: addressValues,
  identification: identificationValues,
  contact: contactValues,
  workInformation: WorkInformationValues,
  requirements: requirementValues,
  educationalAttainments: [],
  employmentHistory: [],
  otherInformation: [],
  member: [],
};

export const fetchEmpRecordWorkInfo = async (): Promise<EmpRecordWorkInfoResponse> => {
  return await apiService.get<EmpRecordWorkInfoResponse>(EMP_RECORDS_WORK_INFORMATION_URL);
};
