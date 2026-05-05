/**
 * @interface  SingleOvertime
 */

export interface SingleOvertime {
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
  ShiftType: {
    ShiftType: string;
    ShiftTypeId: number;
  }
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
  NumberOfHours: number;
  Reason: string;
  ReferenceNo: string;
  FileAttachment: string;
}

export interface CreateEditOvertime {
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
  FileAttachment?: File[];
  ReferenceNo: string;
  TotalComputedHours: number;
}

export const CreateEditOvertimeValues: CreateEditOvertime = {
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
    ShiftTypeId: 0,
    ShiftType: ""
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
  ShiftDate?: string;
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
  ShiftDate: "",
};
