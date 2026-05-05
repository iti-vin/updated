import { LookUpResponse } from "@shared/assets/types/Global";

export interface EMProfileByIdResponse {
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

interface BenefitsInformation {
  leaveBenefits: [];
  allowanceBenefits: [];
}

interface Requirements {
  fileAttachment: string;
}

export interface Schedule extends LookUpResponse {
  shiftType: LookUpResponse;
  shiftHours: number;
  timeIn: string;
  timeOut: string;
  breakIn: string;
  breakOut: string;
  isRestDay: boolean;
  dayOfWeek?: number | null;
  day?: string | null;
  schedule?: LookUpResponse | null;
}

interface ScheduleInformation {
  dayOfWeek: number;
  day: string;
  schedule: Schedule;
}

interface TimeOption extends LookUpResponse {
  frequency: LookUpResponse;
  minutes: number;
  isPerDay: boolean;
}

interface SalaryInformation {
  monthly: number;
  daily: number;
  hourly: number;
  currency: LookUpResponse;
}

interface TimekeepingInformation {
  timeOption: TimeOption;
  scheduleInformation: ScheduleInformation[];
}

interface BankAccountType extends LookUpResponse {
  type: string;
  accountNo: string;
}

interface PayrollInformation {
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

interface Company extends LookUpResponse {
  email: string;
  branch: LookUpResponse;
  division: LookUpResponse;
  department: LookUpResponse;
  designation: LookUpResponse;
  section: LookUpResponse;
  position: LookUpResponse;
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

interface Name {
  lastName: string;
  firstName: string;
  middleName: string;
  suffix: string;
  formalName: string;
  normalName: string;
}

interface RecordInformation {
  reviewer: LookUpResponse;
  approver: LookUpResponse;
  scheduler: LookUpResponse;
  workInformation: WorkInformation;
  payrollInformation: PayrollInformation;
  timekeepingInformation: TimekeepingInformation;
  requirements: Requirements;
  otherInformation: [];
  member: [];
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

interface Contact {
  email: string;
  telephoneNo: string;
  mobileNo: string;
  homePhoneNo: string;
  provincialPhoneNo: string;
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
  educationalAttainments: {
    school: string;
    course: string;
    yearFrom: string;
    yearTo: string;
    address: string;
    attainment: LookUpResponse;
    attainmentStatus: LookUpResponse;
  }[];
  employmentHistory: {
    company: string;
    employeeStatus: string;
    position: string;
    salary: string;
    startDate: string;
    endDate: string;
    reason: string;
  }[];
  contactPersons: { name: string; address: string; contactNo: string; relationship: string }[];
  dependents: {
    name: string;
    relationship: string;
    birthDate: string;
    gender: {
      id: number;
      name: string;
    };
    civilStatus: {
      id: number;
      name: string;
    };
    studying: false;
  }[];
  name: Name;
  birthDate: string;
  birthPlace: string;
  emailAddress: string;
  photo: string;
}
