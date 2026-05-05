import { useForm } from "@mantine/form";

export interface FilterFormInterface {
  DocumentNo: string | null;
  DateField: string | null;
  DateFrom: string | null;
  DateTo: string | null;
  LogTypeId: string | null;
  TimeInOut: string | null;
  DocStatus: string | null;
  BranchCode: string | null;
  Code: string | null;
  Name: string | null;
  ProcessedBy: string | null;
  BranchIds: number[];
  DocStatusIds: string[] | null;
}

export const useMissedLogForm = () => {
  return useForm<FilterFormInterface>({
    mode: "uncontrolled",
    initialValues: {
      DocumentNo: null,
      DateField: null,
      DateFrom: null,
      DateTo: null,
      LogTypeId: null,
      TimeInOut: null,
      DocStatus: null,
      BranchCode: null,
      Code: null,
      Name: null,
      ProcessedBy: null,
      BranchIds: [],
      DocStatusIds: null,
    },
  });
};
