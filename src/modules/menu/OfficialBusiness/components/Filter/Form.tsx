import { useForm } from "@mantine/form";

export interface OfficialBusiness {
  DocumentNo: string | null;
  DateField: string | null;
  DateFrom: string | null;
  DateTo: string | null;
  Location: string | null;
  DocStatus: string | null;
  BranchCode: string | null;
  Code: string | null;
  Name: string | null;
  ProcessedBy: string | null;
  BranchIds: number[];
  DocStatusIds: string[];
  OBTimeIn: string | null;
  OBTimeOut: string | null;
}

export const officialBusinessValues: OfficialBusiness = {
  DocumentNo: null,
  DateField: null,
  DateFrom: null,
  DateTo: null,
  Location: null,
  DocStatus: null,
  BranchCode: null,
  Code: null,
  Name: null,
  ProcessedBy: null,
  BranchIds: [],
  DocStatusIds: [],
  OBTimeIn: null,
  OBTimeOut: null,
};

export const useOfficialBusinessForm = () => {
  return useForm<OfficialBusiness>({
    mode: "uncontrolled",
    initialValues: officialBusinessValues,
  });
};
