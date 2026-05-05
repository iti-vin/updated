/**
 * @interface  SingleProcessTk
 */

export interface SingleProcessTk {
  Id: number;
  Guid: string;
  DocumentNo: string;
  EmployeeId: number;
  EmployeeCode: string;
  EmployeeName: string;
  CompanyId: number;
  BranchId: number;
  DepartmentId: number;
  DateFiled: string;
  Schedule: {
    Id: number;
    Name: string;
    Date: string;
    TimeIn: string;
    TimeOut: string;
    BreakTimeIn: string;
    BreakTimeOut: string;
    IsPremium: boolean;
  };
  Actual: {
    TimeIn: string;
    TimeOut: string;
  };
  Requested: {
    TimeIn: string;
    TimeOut: string;
  };
  FilingStatusId: number;
  FilingStatus: string;
  Reason: string;
  FileAttachment: string;
  TotalComputedHours: number;
}

export interface RequestFormProcessTk {
  DateFiled: string | null;
  Schedule: {
    Id: number;
    Name: string;
    Date: string | null;
    TimeIn: string;
    TimeOut: string;
    BreakTimeIn: string;
    BreakTimeOut: string;
    IsPremium: boolean;
  };
  Actual: {
    TimeIn: string;
    TimeOut: string;
  };
  Requested: {
    TimeIn: string;
    TimeOut: string;
  };
  Reason: string;
  ReferenceNo: string;
  FileAttachment: string;
  TotalComputedHours: number;
}

export const RequestFormProcessTkValues: RequestFormProcessTk = {
  DateFiled: null,
  Schedule: {
    Id: 0,
    Name: "",
    Date: null,
    TimeIn: "",
    TimeOut: "",
    BreakTimeIn: "",
    BreakTimeOut: "",
    IsPremium: false,
  },
  Actual: {
    TimeIn: "",
    TimeOut: "",
  },
  Requested: {
    TimeIn: "",
    TimeOut: "",
  },
  Reason: "",
  FileAttachment: "",
  ReferenceNo: "",
  TotalComputedHours: 0,
};
