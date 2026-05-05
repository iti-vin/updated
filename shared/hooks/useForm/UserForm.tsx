import { createFormContext, FormValidateInput } from "@mantine/form";
import { LookUpResponse } from "@shared/assets/types/Global";

export interface UserForm {
  username: string;
  employee: {
    branchId: number;
    department: {
      id: number;
      name: string;
    };
    company: {
      id: number;
      name: string;
      code: string;
      isActive: boolean;
    };
    id: number;
    code: string;
    name: string;
    firstName: string;
    middleName: string;
    lastName: string;
    emailAddress: string;
  };
  description: string;
  userGroup: Required<Pick<LookUpResponse, "id" | "name">>;
  payrollGroup: Required<Pick<LookUpResponse, "id" | "name">>;
  passwordExpiration: number;
  allowToViewSalary: boolean;
  allowMobileLogin: boolean;
  allowTimekeepingVerification: boolean;
  allowPayrollPosting: boolean;
  isAdministrator: boolean;
  isActive: boolean;
  companies: Required<Pick<LookUpResponse, "id" | "name" | "code"> & { isActive: boolean }>[];

  id?: number;
  guid?: string;
  deletedRecordIds?: [0];
}

export const userFormValues: UserForm = {
  username: "",
  employee: {
    branchId: 0,
    department: {
      id: 0,
      name: "",
    },
    company: {
      id: 0,
      name: "",
      code: "",
      isActive: true,
    },
    id: 0,
    code: "",
    name: "",
    firstName: "",
    middleName: "",
    lastName: "",
    emailAddress: "",
  },
  description: "",
  userGroup: {
    id: 0,
    name: "",
  },
  payrollGroup: {
    id: 0,
    name: "",
  },
  passwordExpiration: 0,
  allowToViewSalary: true,
  allowMobileLogin: true,
  allowTimekeepingVerification: true,
  allowPayrollPosting: true,
  isAdministrator: true,
  isActive: true,
  companies: [
    {
      id: 0,
      name: "",
      code: "",
      isActive: true,
    },
  ],
};

export const [FormProvider, useFormContext, useForm] = createFormContext<UserForm>();

export const useNewUserForm = () =>
  useForm({
    mode: "uncontrolled",
    initialValues: userFormValues,
    validate: baseValidate,
  });

export const useEditUserForm = () =>
  useForm({
    mode: "uncontrolled",
    initialValues: userFormValues,
    // validate: baseValidate,
  });

export const baseValidate: FormValidateInput<UserForm> = {
  employee: {
    emailAddress: (value) => {
      if (value === "") return "Email Address is required";
      else if (!/^\S+@\S+$/.test(value)) return "Enter valid email address";
      return null;
    },
    id: (value: number) => (value === 0 ? "Employee Name is required" : null),
  },
  username: (value) => {
    if (value === "") return "Username is required";
    return null;
  },
  payrollGroup: {
    id: (value: number) => (value === 0 ? "Payroll Group is required" : null),
  },
  userGroup: {
    id: (value: number) => (value === 0 ? "User Group is required" : null),
  },
};
