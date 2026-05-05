import { useForm } from "@mantine/form";

export interface CTOFilterProps {
  DocumentNo: string | null;
  DateField: string | null;
  DateFrom: string | null;
  DateTo: string | null;
  DocStatusIds: number[] | null;
  DocStatus: string | null;
  Schedule: string | null;
  LeaveOptionId: string | null;
  //--- Added
  BranchCode: null;
  Code: string | null;
  Name: string | null;
  ProcessedBy: string | null;
  BranchIds: number[] | null;
}

export const ctoValues: CTOFilterProps = {
  DocumentNo: null,
  DateField: null,
  DateFrom: null,
  DateTo: null,
  DocStatusIds: null,
  DocStatus: null,
  Schedule: null,
  LeaveOptionId: null,

  //--- Added
  BranchCode: null,
  Code: null,
  Name: null,
  ProcessedBy: null,
  BranchIds: null,
};

export const useCTOForm = () => {
  return useForm<CTOFilterProps>({
    mode: "uncontrolled",
    initialValues: ctoValues,
  });
};
