import { LookUpResponse, Response } from "@shared/assets/types/Global";

export interface UserResponses extends Response {
  items: UserItems[];
}

export interface OtherCompany {
  id: number;
  code: string;
  name: string;
}

export interface UserItems {
  id: number;
  guid: string;
  company: Required<Pick<LookUpResponse, "id" | "code" | "name">>;
  branchId: number;
  departmentId: number;
  userInformation: Required<Pick<LookUpResponse, "id" | "name" | "code">> & {
    firstName: string;
    middleName: string;
    lastName: string;
    username: string;
    emailAddress: string;
    isAdministrator: boolean;
  };
  accessRight: {
    userGroup: Required<Pick<LookUpResponse, "id" | "code" | "name">>;
    payrollGroup: Required<Pick<LookUpResponse, "id" | "code" | "name">>;
  };
  permission: {
    allowMobileLogin: boolean;
    allowViewSalary: boolean;
    allowTimekeepingVerification: boolean;
    allowPayrollPosting: boolean;
  };
  companies: Required<Pick<LookUpResponse, "id" | "code" | "name">>[];
  description: string;
  dateLastLogin: string;
  isActive: boolean;
}
