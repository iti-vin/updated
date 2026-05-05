import { useForm } from "@mantine/form";

export interface FilterFormProps {
  DocumentNo: string | null;
  DateFrom: string | null;
  DateTo: string | null;
  BranchCode: string | null;
  Code: string | null;
  Name: string | null;
  RequestSchedule: string | null;
  ProcessedBy: string | null;
  DateField: string | null;
  BranchIds: number[];
  RequestedScheduleId: number | null;
  DocStatusIds: number[] | null;
}
export const filterFormValues: FilterFormProps = {
  DocumentNo: null,
  DateFrom: null,
  DateTo: null,
  BranchCode: null,
  Code: null,
  Name: null,
  RequestSchedule: null,
  ProcessedBy: null,
  DateField: null,
  BranchIds: [],
  RequestedScheduleId: null,
  DocStatusIds: null,
};
export const useChangeScheduleForm = () => {
  return useForm<FilterFormProps>({
    mode: "uncontrolled",
    initialValues: filterFormValues,
  });
};
