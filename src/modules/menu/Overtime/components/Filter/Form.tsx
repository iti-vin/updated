import { useForm } from "@mantine/form";

export interface OvertimeFilterProps {
  DocumentNo: string | null;
  DateField: string | null;
  DateFrom: string | null;
  DateTo: string | null;
  DocStatusIds: number[] | null;
  DocStatus: string | null;
  Schedule: string | null;
  //--- Added
  BranchCode: string | null;
  Code: string | null;
  Name: string | null;
  ProcessedBy: string | null;
  BranchIds: number[] | null;
  NumOfHours: string | null;
}

const overtimeValues = {
  DocumentNo: null,
  DateField: null,
  DateFrom: null,
  DateTo: null,
  DocStatusIds: null,
  DocStatus: null,
  Schedule: null,

  //--- Added
  BranchCode: null,
  Code: null,
  Name: null,
  ProcessedBy: null,
  BranchIds: null,
  NumOfHours: null,
};

export const useOvertimeForm = () => {
  return useForm<OvertimeFilterProps>({
    mode: "uncontrolled",
    initialValues: overtimeValues,
  });
};
