import { FormValidateInput, useForm } from "@mantine/form";

export interface ThirteenthMonthForm {
  coverageDate: { DateFrom: string; DateTo: string };
  group: string;
  releaseDate: string;
  policy: string;
  absences: boolean;
  undertime: boolean;
  tardiness: boolean;
  remarks: string;
}

export const thirteenthMonth: ThirteenthMonthForm = {
  coverageDate: { DateFrom: "", DateTo: "" },
  group: "",
  releaseDate: "",
  policy: "Follow",
  absences: false, // this state is for override policy
  undertime: false, // this state if for ovveride policy
  tardiness: false, // this state if for ovveride policy
  remarks: "",
};

export const useNewThirteenthMonthForm = () =>
  useForm<ThirteenthMonthForm>({
    mode: "uncontrolled",
    initialValues: thirteenthMonth,
    validate: baseValidate,
  });

export const useEditThirteenthMonthForm = () =>
  useForm<ThirteenthMonthForm>({
    mode: "uncontrolled",
    initialValues: thirteenthMonth,
    validate: baseValidate,
  });

export const baseValidate: FormValidateInput<ThirteenthMonthForm> = {
  coverageDate: {
    DateFrom: (value, values) => {
      if (value === null || value === "") return "Date From is required";
      if (value > values.coverageDate.DateTo!) return "Date From must be before Date To";
      return null;
    },
    DateTo: (value, values) => {
      if (value === null || value === "") return "Date To is required";
      if (value < values.coverageDate.DateFrom!) return "Date To must be after Date From";
      return null;
    },
  },
  group: (value) => {
    if (value === "") return "Payroll Group is required";
    return null;
  },
};
