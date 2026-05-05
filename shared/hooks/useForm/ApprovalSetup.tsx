import { EmployeeItem } from "@/modules/settings/ApprovalSetup/models/response/approvalSetup";
import { FormValidateInput, useForm } from "@mantine/form";

export interface ApprovalSetUpForm {
  employeeList: EmployeeItem[];
}

export const approvalSetup: ApprovalSetUpForm = {
  employeeList: [],
};

export const useNewApprovelSetupForm = () =>
  useForm<ApprovalSetUpForm>({
    mode: "uncontrolled",
    initialValues: approvalSetup,
    validate: baseValidate,
  });

export const useEditApprovelSetupForm = () =>
  useForm<ApprovalSetUpForm>({
    mode: "uncontrolled",
    initialValues: approvalSetup,
    validate: baseValidate,
  });

export const baseValidate: FormValidateInput<ApprovalSetUpForm> = {};
