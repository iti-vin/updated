import { useForm } from "@mantine/form";

export interface OffsetFilterProps {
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
  numOfhours: number | null;
  BranchIds: number[] | null;
}

const offsetValues = {
  DocumentNo: null,
  DateField: null,
  DateFrom: null,
  DateTo: null,
  DocStatusIds: null,
  Schedule: null,
  DocStatus: null,

  //--- Added
  BranchCode: null,
  Code: null,
  Name: null,
  ProcessedBy: null,
  numOfhours: null,
  BranchIds: null,
};

export const useOffsetForm = () => {
  return useForm<OffsetFilterProps>({
    mode: "uncontrolled",
    initialValues: offsetValues,
  });
};
