import { useForm } from "@mantine/form";

interface Offset {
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

const offsetValues = {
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

export const useOffsetForm = () => {
  return useForm<Offset>({
    mode: "uncontrolled",
    initialValues: offsetValues,
  });
};
