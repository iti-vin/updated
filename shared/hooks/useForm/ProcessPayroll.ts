import { FormValidateInput, useForm } from "@mantine/form";
import { CutOff, CutOffValues } from "@shared/assets/types/Global";

export interface NewRecordPayrollProcessFormInterface {
  name: string;
  timekeeping: Timekeeping;
  payrollOption: PayrollOption;
  remarks: string;
}
interface Timekeeping {
  id: number;
  companyId: number;
  name: string;
  documentNo: string;
  cutOff: CutOff;
}
interface PayrollOption {
  applyRetro: boolean;
  applyLoan: boolean;
  applyIncomeAndDeduction: boolean;
  applyLeaveConversion: boolean;
  applyNthMonth: boolean;
  applyServiceCharge: boolean;
}
const PayrollOptionValues: PayrollOption = {
  applyRetro: false,
  applyLoan: false,
  applyIncomeAndDeduction: false,
  applyLeaveConversion: false,
  applyNthMonth: false,
  applyServiceCharge: false,
};

const TimekeepingValues: Timekeeping = {
  id: 0,
  companyId: 0,
  name: "",
  documentNo: "",
  cutOff: CutOffValues,
};

export const NewRecordPayrollProcessFormValues: NewRecordPayrollProcessFormInterface = {
  name: "",
  timekeeping: TimekeepingValues,
  payrollOption: PayrollOptionValues,
  remarks: "",
};

export const useNewRecordProcessPayrollForm = () =>
  useForm<NewRecordPayrollProcessFormInterface>({
    initialValues: NewRecordPayrollProcessFormValues,
    validate: baseValidate,
  });

export const useGeneratePostCancelRecordProcessPayrollForm = () =>
  useForm<NewRecordPayrollProcessFormInterface>({
    initialValues: NewRecordPayrollProcessFormValues,
  });

const baseValidate: FormValidateInput<NewRecordPayrollProcessFormInterface> = (values) => {
  const errors: Record<string, string> = {};
  if (!values.timekeeping.documentNo) {
    errors["timekeeping.documentNo"] = "TK process is required";
  }
  return errors;
};
