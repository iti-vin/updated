/**
 * @version    HRDotNet(v.2.0.0)
 * @author     Hersvin Fred De La Cruz Labastida
 */

import { DateRangeTypeValues, LookUpResponseValues } from "@shared/assets/types/Global";
import { ChangeScheduleTypes, CosItems } from "./Types";
import { CosFormRequest } from "@shared/hooks/useForm/COS";

const Requested = {
  ...LookUpResponseValues,
  isRestDay: false,
};

const Filings = {
  id: 0,
  guid: "",
  requested: Requested,
  documentNo: "",
  dateFiled: DateRangeTypeValues,
  dateTransaction: "",
  filingStatus: LookUpResponseValues,
  cancelledBy: null,
  reviewedBy: null,
  approvedBy: null,
  reason: "",
  fileAttachment: "",
  referenceNo: "",
};

export const Items: CosItems = {
  id: 0,
  code: "",
  name: "",
  companyId: 0,
  branchId: 0,
  departmentId: 0,
  filing: Filings,
  dateTransaction: "",
  editLog: null,
};

export const ChangeScheduleValues: ChangeScheduleTypes = {
  items: [Items],
  page: 0,
  pageSize: 0,
  pageCount: 0,
  total: 0,
};

export const SchedulesItems = {
  id: 0,
  code: "",
  guid: "",
  name: "",
  description: "",
  timeIn: "",
  timeOut: "",
  breakIn: "",
  breakOut: "",
  shiftType: {
    id: 0,
    name: "",
  },
  shiftHours: 0,
  isRestDay: false,
};

export const SchedulesValues = {
  items: [SchedulesItems],
};

export const EmployeesItems = {
  id: 0,
  code: "",
  name: "",
  companyId: 0,
  branchId: 0,
  departmentId: 0,
};
export const EmployeesValues = {
  items: [EmployeesItems],
};

export const mapEditFormValues = (viewItems: CosItems) => ({
  UploadedFile: "",
  DateFiled: {
    DateFrom: viewItems.filing.dateFiled.dateFrom || "",
    DateTo: viewItems.filing.dateFiled.dateTo || "",
  },
  Requested: {
    Id: viewItems.filing.requested?.id || 0,
    Name: viewItems.filing.requested?.name || "",
    IsRestDay: viewItems.filing.requested?.isRestDay || false,
  },
  ReferenceNo: viewItems.filing.referenceNo || "",
  FileAttachment: viewItems.filing.fileAttachment || "",
  Reason: viewItems.filing.reason || "",
});

export const EditRequestPayload = (viewItems: CosItems, values: CosFormRequest) => {
  const { filing, id, code, name, companyId, branchId, departmentId } = viewItems;

  return {
    Id: filing.id,
    Guid: filing.guid,
    DocumentNo: filing.documentNo,
    EmployeeId: id,
    EmployeeCode: code,
    EmployeeName: name,
    CompanyId: companyId,
    BranchId: branchId,
    DepartmentId: departmentId,
    DateFiled: {
      DateFrom: values.DateFiled.DateFrom ?? filing.dateFiled.dateFrom,
      DateTo: values.DateFiled.DateTo ?? filing.dateFiled.dateTo,
    },

    Requested: {
      Id: values.Requested.Id || filing.requested.id,
      Name: values.Requested.Name || filing.requested.name,
      IsRestDay: values.Requested.IsRestDay || filing.requested.isRestDay,
    },
    FilingStatusId: filing.filingStatus.id,
    FilingStatus: filing.filingStatus.name,
    Reason: values.Reason ?? filing.reason,
    FileAttachment: filing.fileAttachment,
    ReferenceNo: values.ReferenceNo,
  };
};
