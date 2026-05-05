import { LookUpResponse } from "@shared/assets/types/Global";

export interface IEmployeeProfile {
  id: number;
  code: string;
  guid: string;
  personalInformation: IPersonalInformation;
  address: IAddress;
  identification: IIdentification;
  contact: IContact;
}
export interface IFamilyInformation {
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
export interface IContact {
  telephoneNo: string;
  contactNo: string;
  mobileNo: string;
  homePhoneNo: string;
  provincialPhoneNo: string;
}
export interface IIdentification {
  sssNo: string;
  hdmfNo: string;
  phicNo: string;
  tinNo: string;
  driversLicenseNo: string;
  gsisNo: string;
  passportNo: string;
}
export interface IAddress {
  home: string;
  homeZipCode: string;
  provincial: string;
  provincialZipCode: string;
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
  nationality: LookUpResponse;
  citizenship: LookUpResponse;
  bloodType: LookUpResponse;
  civilStatus: LookUpResponse;
  religion: LookUpResponse;
  gender: LookUpResponse;
  weight: number;
  height: number;
  familyInformation: IFamilyInformation;
  name: IName;
  birthDate: string;
  birthPlace: string;
  emailAddress: string;
  photo: string;
}
