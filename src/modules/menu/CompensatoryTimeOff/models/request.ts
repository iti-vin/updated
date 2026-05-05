import { CTOItems } from "./response";

export interface CTORequestData {
  UploadedFile: string;
  Id: number;
  Guid: string;
  DocumentNo: string;
  EmployeeId: number;
  EmployeeCode: string;
  EmployeeName: string;
  CompanyId: number;
  BranchId: number;
  DepartmentId: number;

  DateFiled: {
    DateFrom: string;
    DateTo: string;
  };

  LeaveParameter: {
    Id: number;
    Code: string;
    Name: string;
  };

  LeaveOption: {
    Id: number;
    Name: string;
    Type: string;
    Amount: string;
  };

  FilingStatusId: number;
  FilingStatus: string;
  ReferenceNo: string;
  DateTransaction: string;
  FileAttachment: string;
  Offsets: Offset[];
  Reason: string;
  EditLog: string;
}

export interface Offset {
  id: number;
  guid: string;
  documentNo: string;
  amount: number;
}

export const ctoRequestValues = (data: CTOItems): CTORequestData => {
  return {
    UploadedFile: "",
    Id: data.filing.id,
    Guid: data.filing.guid,
    DocumentNo: data.filing.documentNo,
    EmployeeId: data.id,
    EmployeeCode: data.code,
    EmployeeName: data.name,
    CompanyId: data.companyId,
    BranchId: data.branchId,
    DepartmentId: data.departmentId,

    DateFiled: {
      DateFrom: data.filing.dateFiled.dateFrom,
      DateTo: data.filing.dateFiled.dateTo,
    },

    LeaveParameter: {
      Id: data.filing.leaveParameter.id,
      Code: data.filing.leaveParameter.code!,
      Name: data.filing.leaveParameter.name,
    },

    LeaveOption: {
      Id: data.filing.leaveOption.id,
      Name: data.filing.leaveOption.name,
      Type: data.filing.leaveOption.type,
      Amount: data.filing.leaveOption.amount!,
    },

    FilingStatusId: data.filing.filingStatus.id,
    FilingStatus: data.filing.filingStatus.name,
    ReferenceNo: data.filing.referenceNo,
    DateTransaction: data.filing.dateTransaction,
    FileAttachment: data.filing.fileAttachment,
    Offsets: data.filing.offsets,
    Reason: data.filing.reason,
    EditLog: "",
  };
};
