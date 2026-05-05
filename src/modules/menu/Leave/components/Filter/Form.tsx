import { useForm } from "@mantine/form";

export interface Leave {
  DocumentNo: string | null;
  LeaveType: string | null;
  DateField: string | null;
  DateFrom: Date | null;
  DateTo: Date | null;
  DocStatusIds: number[] | null;
  DocStatus: string | null;
  LeaveParameter: string | null;
  BranchCode: null;
  Code: string | null;
  Name: string | null;
  ProcessedBy: string | null;
  BranchIds: number[] | null;
}

export const leaveValues: Leave = {
  DocumentNo: null,
  LeaveType: null,
  DateField: null,
  DateFrom: null,
  DateTo: null,
  LeaveParameter: null,
  DocStatusIds: null,
  DocStatus: null,
  BranchCode: null,
  Code: null,
  Name: null,
  ProcessedBy: null,

  BranchIds: null,
};

export const useLeaveForm = () => {
  return useForm<Leave>({
    mode: "uncontrolled",
    initialValues: leaveValues,
  });
};
