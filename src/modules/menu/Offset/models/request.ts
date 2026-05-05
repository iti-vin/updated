/**
 * @interface  SingleOffset
 */

export interface SingleOffset {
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
    ShiftType: string;
    ShiftTypeId: number;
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
  ReferenceNo: string;
  FileAttachment: string;
  TotalComputedHours: number;
}

export interface RequestFormOffset {
  DateFiled: string | null;
  ShiftType: {
    ShiftType: string;
    ShiftTypeId: number;
  }
  Schedule: {
    Id: number;
    Name: string;
    Date: string | null;
    TimeIn: string;
    TimeOut: string;
    BreakTimeIn: string;
    BreakTimeOut: string;
    IsPremium: boolean;
    ShiftType: string;
    ShiftTypeId: number;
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
  FileAttachment?: File[];
  TotalComputedHours: number;
}

export const RequestFormOffsetValues: RequestFormOffset = {
  DateFiled: null,
  ShiftType:{
    ShiftType: "",
    ShiftTypeId: 0,
  },
  Schedule: {
    Id: 0,
    Name: "",
    Date: null,
    TimeIn: "",
    TimeOut: "",
    BreakTimeIn: "",
    BreakTimeOut: "",
    IsPremium: false,
    ShiftType: "",
    ShiftTypeId: 0,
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
  FileAttachment: undefined,
  ReferenceNo: "",
  TotalComputedHours: 0,
};

export interface RequestData {
  DateFiled: string | null;
  Actual: {
    TimeIn: string;
    TimeOut: string;
  };
  Requested: {
    TimeIn: string;
    TimeOut: string;
  };
  Reference: string;
  Shift: string;
}

export const RequestDataValues: RequestData = {
  DateFiled: null,
  Actual: {
    TimeIn: "",
    TimeOut: "",
  },
  Requested: {
    TimeIn: "",
    TimeOut: "",
  },

  Reference: "",
  Shift: "",
};
