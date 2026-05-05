import { PayrollParameterItems, PayrollItems } from "../models/response/payrollParameterModel";

export const PayrollParameterItemsValues: PayrollParameterItems = {
  id: 0,
  code: "",
  name: "",
  payrollItemList: [],
  dateCreated: "",
  createdBy: "",
  remarks: "",
  status: "",
};

export const PayrollItemsValues: PayrollItems = {
  id: 0,
  code: "",
  name: "",
  guid: "",
  description: "",
  rate: "",
  amount: 0,
  period1: false,
  period2: false,
  sss: false,
  hdmf: false,
  phic: false,
  thmonth: false,
};

export const transformViewItems = (view: any) => ({
  code: view.code,
  name: view.name,
  payrollItemList: view.payrollItemList,
  remarks: view.remarks,
});
