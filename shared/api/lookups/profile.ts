import apiService from "@/services/http";
import { PROFILE_URL } from "./urls";
import { LookUpResponse, LookUpResponseValues } from "@shared/assets/types/Global";

export interface ProfileResponse {
  id: number;
  guid: string;
  code: string;
  personalInformation: PersonalInformation;
  recordInformation: RecordInformation;
  benefitsInformation: BenefitsInformation;
  creator: string;
  modified: string;
  isComplete: boolean;
}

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
  contact: Contact;
  address: Address;
  identification: Identification;
  educationalAttainments: [];
  employmentHistory: [];
  contactPersons: [];
  dependents: [];
  name: Name;
  birthDate: string;
  birthPlace: string;
  emailAddress: string;
  photo: string;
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

interface Contact {
  email: string;
  telephoneNo: string;
  mobileNo: string;
  homePhoneNo: string;
  provincialPhoneNo: string;
}

interface Address {
  home: string;
  homeZipCode: LookUpResponse;
  homeMobileNo: string;
  homeLandline: string;
  provincial: string;
  provincialZipCode: LookUpResponse;
  provincialMobileNo: string;
  provincialLandline: string;
}

interface Identification {
  sssNo: string;
  hdmfNo: string;
  phicNo: string;
  tinNo: string;
  driversLicenseNo: string;
  gsisNo: string;
  passportNo: string;
  rdoCode: string;
}

interface Name {
  lastName: string;
  firstName: string;
  middleName: string;
  suffix: string;
  formalName: string;
  normalName: string;
}

interface RecordInformation {
  reviewer: string;
  approver: LookUpResponse;
  scheduler: string;
  workInformation: WorkInformation;
  payrollInformation: PayrollInformation;
  timekeepingInformation: TimekeepingInformation;
  requirements: Requirements;
  otherInformation: [];
  member: [];
}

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
}

interface Company extends LookUpResponse {
  email: string;
  branch: LookUpResponse;
  division: LookUpResponse;
  department: LookUpResponse;
  designation: LookUpResponse;
  section: LookUpResponse;
  position: LookUpResponse;
}

export interface PayrollInformation {
  isHoldSalary: boolean;
  isMinimumWageEarner: boolean;
  paymentScheme: LookUpResponse;
  paymentFrequency: LookUpResponse;
  payrollParameter: LookUpResponse;
  payrollBenefits: LookUpResponse;
  payrollGroup: LookUpResponse;
  paymentMode: LookUpResponse;
  bank: LookUpResponse;
  bankAccountType: BankAccountType;
  taxExemption: LookUpResponse;
  salaryInformation: SalaryInformation;
}
interface SalaryInformation {
  monthly: number;
  daily: number;
  hourly: number;
  currency: LookUpResponse;
}

interface BankAccountType extends LookUpResponse {
  type: string;
  accountNo: string;
}

interface TimekeepingInformation {
  timeOption: TimeOption;
  scheduleInformation: ScheduleInformation[];
}

interface TimeOption extends LookUpResponse {
  frequency: LookUpResponse;
  minutes: number;
  isPerDay: boolean;
}

interface ScheduleInformation {
  dayOfWeek: number;
  day: string;
  schedule: Schedule;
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

interface Requirements {
  fileAttachment: string;
}

interface BenefitsInformation {
  leaveBenefits: [];
  allowanceBenefits: AllowanceBenefits[];
}

interface AllowanceBenefits extends LookUpResponse {
  amount: number;
  period1: boolean;
  period2: boolean;
  absence: boolean;
  undertime: boolean;
  tardiness: boolean;
  minHoursForHalfDayAllowance: number;
  minHoursForWholeDayAllowance: number;
  formulaDescription: string;
}

const benefitsInformationValues: BenefitsInformation = {
  leaveBenefits: [],
  allowanceBenefits: [],
};
const scheduleValues: Schedule = {
  shiftType: LookUpResponseValues,
  shiftHours: 0,
  timeIn: "",
  timeOut: "",
  breakIn: "",
  breakOut: "",
  isRestDay: true,
  ...LookUpResponseValues,
};

const scheduleInformationValues: ScheduleInformation = {
  dayOfWeek: 0,
  day: "",
  schedule: scheduleValues,
};

const requirementsValues: Requirements = {
  fileAttachment: "",
};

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

const contactValues: Contact = {
  email: "",
  telephoneNo: "",
  mobileNo: "",
  homePhoneNo: "",
  provincialPhoneNo: "",
};

const addressValues: Address = {
  home: "",
  homeZipCode: LookUpResponseValues,
  homeMobileNo: "",
  homeLandline: "",
  provincial: "",
  provincialZipCode: LookUpResponseValues,
  provincialMobileNo: "",
  provincialLandline: "",
};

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

const bankAccountTypeValues: BankAccountType = {
  type: "",
  accountNo: "",
  ...LookUpResponseValues,
};

const identificationValues: Identification = {
  sssNo: "",
  hdmfNo: "",
  phicNo: "",
  tinNo: "",
  driversLicenseNo: "",
  gsisNo: "",
  passportNo: "",
  rdoCode: "",
};

const nameValues: Name = {
  lastName: "",
  firstName: "",
  middleName: "",
  suffix: "",
  formalName: "",
  normalName: "",
};

const timeOptionValues: TimeOption = {
  frequency: LookUpResponseValues,
  minutes: 0,
  isPerDay: false,
  ...LookUpResponseValues,
};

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
  contact: contactValues,
  address: addressValues,
  identification: identificationValues,
  educationalAttainments: [],
  employmentHistory: [],
  contactPersons: [],
  dependents: [],
  name: nameValues,
  birthDate: "",
  birthPlace: "",
  emailAddress: "",
  photo: "",
};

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
};

const salaryinformationValues: SalaryInformation = {
  monthly: 0,
  daily: 0,
  hourly: 0,
  currency: LookUpResponseValues,
};

export const payrollInformationValues: PayrollInformation = {
  isHoldSalary: false,
  isMinimumWageEarner: false,
  paymentScheme: LookUpResponseValues,
  paymentFrequency: LookUpResponseValues,
  payrollParameter: LookUpResponseValues,
  payrollBenefits: LookUpResponseValues,
  payrollGroup: LookUpResponseValues,
  paymentMode: LookUpResponseValues,
  bank: LookUpResponseValues,
  bankAccountType: bankAccountTypeValues,
  taxExemption: LookUpResponseValues,
  salaryInformation: salaryinformationValues,
};

export const profileResponseValues: ProfileResponse = {
  id: 0,
  guid: "",
  code: "",
  personalInformation: personalInformationValues,
  recordInformation: {
    reviewer: "",
    approver: LookUpResponseValues,
    scheduler: "",
    workInformation: workInformationValues,
    payrollInformation: payrollInformationValues,
    timekeepingInformation: {
      timeOption: timeOptionValues,
      scheduleInformation: [scheduleInformationValues],
    },
    requirements: requirementsValues,
    otherInformation: [],
    member: [],
  },
  benefitsInformation: benefitsInformationValues,
  creator: "",
  modified: "",
  isComplete: false,
};

export const fetchProfile = async (): Promise<ProfileResponse> => {
  return await apiService.get<ProfileResponse>(PROFILE_URL);
};

export const fetchProfileById = async (id: number): Promise<ProfileResponse> => {
  return await apiService.get<ProfileResponse>(`employee-management/${id}/profile`);
};
