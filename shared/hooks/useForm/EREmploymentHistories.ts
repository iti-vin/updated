import { useForm } from "@mantine/form";

export interface EREmploymentHistoryItem {
  company: string;
  employeeStatus: string;
  position: string;
  salary: string;
  startDate: string;
  endDate: string;
  reason: string;
}

export type EREmploymentHistoryFormProps = EREmploymentHistoryItem[];

export const erEmploymentHistoryItemValues: EREmploymentHistoryItem = {
  company: "",
  employeeStatus: "",
  position: "",
  salary: "",
  startDate: "",
  endDate: "",
  reason: "",
};

export const erEmploymentHistoryFormValues: EREmploymentHistoryFormProps = [erEmploymentHistoryItemValues];

export const useEditEREmploymentHistoryForm = () =>
  useForm<EREmploymentHistoryFormProps>({
    mode: "uncontrolled",
    initialValues: erEmploymentHistoryFormValues,
  });
