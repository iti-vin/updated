import { FormValidateInput, useForm } from "@mantine/form";
import { LookUpResponse, LookUpResponseValues } from "@shared/assets/types/Global";

export interface NewRecordProcessTk {
  companyId: number;
  cutOff: {
    id: number;
    name: string;
    dateFrom: string;
    dateTo: string;
    datePayoutSchedule: string;
    paymentFrequency: LookUpResponse;
    period: LookUpResponse;
  };
  payrollGroup: LookUpResponse;
  remarks: string;
  id?: number;
  guid?: string;
  documentNo?: string;
  filingStatus?: LookUpResponse;
}

export const NewRecordProcessTkValues: NewRecordProcessTk = {
  companyId: 0,
  cutOff: {
    id: 0,
    name: "",
    dateFrom: "",
    dateTo: "",
    datePayoutSchedule: "",
    paymentFrequency: LookUpResponseValues,
    period: LookUpResponseValues,
  },
  payrollGroup: LookUpResponseValues,
  remarks: "",
  id: 0,
  guid: "",
  documentNo: "",
  filingStatus: LookUpResponseValues,
};

export const useNewRecordProcessTkForm = () =>
  useForm<NewRecordProcessTk>({
    initialValues: NewRecordProcessTkValues,
    validate: baseValidate,
  });

export const useUpdateVerifyRecordProcessTkForm = () =>
  useForm<NewRecordProcessTk>({
    initialValues: NewRecordProcessTkValues,
  });

const baseValidate: FormValidateInput<NewRecordProcessTk> = (values) => {
  const errors: Record<string, string> = {};
  if (!values.cutOff.period.name) {
    errors["cutOff.period.name"] = "Cutoff period name is required";
  }
  if (!values.remarks) {
    errors.remarks = "Reason is required";
  }
  return errors;
};
