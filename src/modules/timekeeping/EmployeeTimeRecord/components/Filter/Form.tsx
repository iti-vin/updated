import { useForm } from "@mantine/form";

interface FilterFormInterface {
  DocumentNo: string | null;
  DateField: string | null;
  DateFrom: string | null;
  DateTo: string | null;
  LogTypeId: string | null;
  TimeInOut: string | null;
  DocStatusIds: null;
  BranchCode: null;
  Code: null;
  Name: null;
}
export const useEmployeeTimeRecordForm = () => {
  return useForm<FilterFormInterface>({
    mode: "uncontrolled",
    initialValues: {
      DocumentNo: null,
      DateField: null,
      DateFrom: null,
      DateTo: null,
      LogTypeId: null,
      TimeInOut: null,
      DocStatusIds: null,
      BranchCode: null,
      Code: null,
      Name: null,
    },
  });
};
