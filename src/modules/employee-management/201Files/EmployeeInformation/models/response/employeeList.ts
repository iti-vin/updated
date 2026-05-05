import { LookUpResponse, LookUpResponseValues, Response, ResponseValues } from "@shared/assets/types/Global";

export interface EmploymentRecordEmployeeListResponse extends Response {
  items: EmploymentRecordEmployeeListItem[];
}

export interface EmploymentRecordEmployeeListItem extends LookUpResponse {
  company: Company;
  employmentStatus: LookUpResponse;
  accessNo: string;
  dateHired: string;
  dateRegularization: string;
  isComplete: boolean;
  photo: string;
  created: Created;
}

interface Created extends LookUpResponse {
  dateCreated: string;
}

interface Company extends LookUpResponse {
  email: string;
  branch: LookUpResponse;
  division: LookUpResponse;
  department: LookUpResponse;
  designation: LookUpResponse;
  section: string;
  position: LookUpResponse;
}

const createdValues: Created = {
  dateCreated: "",
  ...LookUpResponseValues,
};

const companyValues: Company = {
  email: "",
  branch: LookUpResponseValues,
  division: LookUpResponseValues,
  department: LookUpResponseValues,
  designation: LookUpResponseValues,
  section: "",
  position: LookUpResponseValues,
  ...LookUpResponseValues,
};

export const employmentRecordEmployeeListItemValues: EmploymentRecordEmployeeListItem = {
  company: companyValues,
  employmentStatus: LookUpResponseValues,
  accessNo: "",
  dateHired: "",
  dateRegularization: "",
  isComplete: false,
  photo: "",
  created: createdValues,
  ...LookUpResponseValues,
};

export const employmentRecordEmployeeListValues: EmploymentRecordEmployeeListResponse = {
  items: [employmentRecordEmployeeListItemValues],
  ...ResponseValues,
};
