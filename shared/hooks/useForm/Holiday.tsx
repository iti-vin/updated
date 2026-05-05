import { FormValidateInput, useForm } from "@mantine/form";

export interface HolidayForm {
  code: string;
  name: string;
  holidayDate: { DateFrom: string; DateTo: string };
  type: string;
  location: string;
  repeat: string;
  locationID: number;
  remarks: string;
}

export const holiday: HolidayForm = {
  code: "",
  name: "",
  holidayDate: { DateFrom: "", DateTo: "" },
  type: "",
  location: "",
  locationID: 0,
  repeat: "Does not repeat",
  remarks: "",
};

export const useNewHolidayForm = () =>
  useForm<HolidayForm>({
    mode: "uncontrolled",
    initialValues: holiday,
    validate: baseValidate,
  });

export const useEditHolidayForm = () =>
  useForm<HolidayForm>({
    mode: "uncontrolled",
    initialValues: holiday,
    validate: baseValidate,
  });

export const baseValidate: FormValidateInput<HolidayForm> = {
  code: (value) => {
    if (value === "") return "Code is required";
    return null;
  },
  name: (value) => {
    if (value.trim() === "") return "Name is required";

    return null;
  },
  holidayDate: {
    DateFrom: (value, values) => {
      if (value === null || value === "") return "Date From is required";
      if (value > values.holidayDate.DateTo!) return "Date From must be before Date To";
      return null;
    },
    DateTo: (value, values) => {
      if (value === null || value === "") return "Date To is required";
      if (value < values.holidayDate.DateFrom!) return "Date To must be after Date From";
      return null;
    },
  },
  type: (value) => {
    if (value === "") return "Payment Frequency is required";
    return null;
  },
  location: (value) => {
    if (value === "") return "Location is required";
    return null;
  },
};
