import { LookUpResponse } from "@shared/assets/types/Global";

export interface IEmployeeWorkInformation {
  id: number;
  code: string;
  guid: string;
  personalInformation: IPersonalInformation;
  contact: IContact;
  workInformation: IWorkInformation;
}
export interface IName {
  lastName: string;
  firstName: string;
  middleName: string;
  suffix: string;
  formalName: string;
  normalName: string;
}
export interface IPersonalInformation {
  name: IName;
  birthDate: string;
  birthPlace: string;
  emailAddress: string;
  photo: string;
}
export interface IContact {
  telephoneNo: string;
  contactNo: string;
  mobileNo: string;
  homePhoneNo: string;
  provincialPhoneNo: string;
}
export interface ITimeOption {
  id: number;
  code: string;
  name: string;
  minutes: number;
}
export interface ICompany {
  id: number;
  code: string;
  name: string;
  email: string;
}
export interface IWorkInformation {
  accessNo: string;
  dateRegularize: string;
  dateStart: string;
  dateEnd: string;
  notRequiredToLog: true;
  company: ICompany;
  branch: IBranch;
  section: LookUpResponse;
  department: LookUpResponse;
  division: LookUpResponse;
  position: LookUpResponse;
  designation: LookUpResponse;
  employmentStatus: LookUpResponse;
  payrollGroup: LookUpResponse;
  union: LookUpResponse;
  timeOption: ITimeOption;
}
export interface IBranch {
  id: number;
  code: string;
  name: string;
}
