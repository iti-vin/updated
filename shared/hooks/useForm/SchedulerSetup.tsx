import { EmployeeItem } from "@/modules/settings/SchedulerSetup/models/response/schedulerSetup";
import { FormValidateInput, useForm } from "@mantine/form";

export interface SchedulerSetUpForm {
  employeeList: EmployeeItem[];
}

export const schedulerSetup: SchedulerSetUpForm = {
  employeeList: [],
};

export const useNewSchedulerSetupForm = () =>
  useForm<SchedulerSetUpForm>({
    mode: "uncontrolled",
    initialValues: schedulerSetup,
    validate: baseValidate,
  });

export const useEditSchedulerSetupForm = () =>
  useForm<SchedulerSetUpForm>({
    mode: "uncontrolled",
    initialValues: schedulerSetup,
    validate: baseValidate,
  });

export const baseValidate: FormValidateInput<SchedulerSetUpForm> = {};
