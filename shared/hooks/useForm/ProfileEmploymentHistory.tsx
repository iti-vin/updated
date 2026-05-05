import { useForm } from "@mantine/form";

export interface ProfileEducationalItem {
  company: string;
  employeeStatus: string;
  position: string;
  salary: string;
  startDate: string | null;
  endDate: string | null;
  reason: string;
}

export type ProfileEmploymentHistoryProps = ProfileEducationalItem[];

export const profileEmploymentHistoryFormValues: ProfileEmploymentHistoryProps = [
  {
    company: "",
    employeeStatus: "",
    position: "",
    salary: "",
    startDate: null,
    endDate: null,
    reason: "",
  },
];

export const useEditEmploymentHistoryForm = () =>
  useForm<ProfileEmploymentHistoryProps>({
    mode: "uncontrolled",
    initialValues: profileEmploymentHistoryFormValues,
  });
