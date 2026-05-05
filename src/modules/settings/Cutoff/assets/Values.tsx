import { CutOffItems } from "../models/response/cutoffModel";

export const CutoffItemsValues: CutOffItems = {
  id: 0,
  code: "",
  name: "",
  coverageDate: { DateFrom: "", DateTo: "" },
  period: "",
  paymentFrequency: "",
  payrollGroup: "",
  payDate: "",
  dateCreated: "",
  createdBy: "",
  remarks: "",
  status: "",
};

export const paymentFrequencyData = [
  { value: "Monthly", label: "Monthly" },
  { value: "Semi-monthly", label: "Semi-monthly" },
];

export const periodData = [
  { value: "Period 1", label: "Period 1" },
  { value: "Period 2", label: "Period 2" },
];

export const payrollGroupData = [
  { value: "All", label: "All" },
  { value: "Non-confidential", label: "Non-confidential" },
  { value: "Confidential", label: "Confidential" },
];

export const noteText =
  "Based on system policy, this cutoff period can no longer be edited. The modification deadline was";

export const transformViewItems = (view: any) => ({
  coverageDate: {
    DateFrom: view.coverageDate.DateFrom,
    DateTo: view.coverageDate.DateTo,
  },
  code: view.code,
  name: view.name,
  paymentFrequency: view.paymentFrequency,
  period: view.period,
  payrollGroup: view.payrollGroup,
  date: view.payDate,
  remarks: view.remarks,
});
