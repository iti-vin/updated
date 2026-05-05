import { useForm } from "@mantine/form";

interface PayrollDisbursement {
  DocumentNo: string | null;
  DateField: string | null;
  DateFrom: string | null;
  DateTo: string | null;
  DocStatusIds: null;
  Schedule: string | null;
  //--- Added
  BranchCode: null;
  Code: null;
  Name: null;
}

const overtimeValues = {
  DocumentNo: null,
  DateField: null,
  DateFrom: null,
  DateTo: null,
  DocStatusIds: null,
  Schedule: null,

  //--- Added
  BranchCode: null,
  Code: null,
  Name: null,
};

export const usePayrollDisbursementForm = () => {
  return useForm<PayrollDisbursement>({
    mode: "uncontrolled",
    initialValues: overtimeValues,
  });
};
