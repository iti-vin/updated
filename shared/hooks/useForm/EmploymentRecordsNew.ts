import { useForm } from "@mantine/form";

interface Name {
  LastName: string;
  FirstName: string;
  MiddleName: string;
  Suffix: string;
}

const nameValues: Name = {
  LastName: "",
  FirstName: "",
  MiddleName: "",
  Suffix: "",
};

interface LookupProps {
  Id: number;
  Name: string;
  Code?: string | null;
}

const lookupPropValues: LookupProps = {
  Id: 0,
  Name: "",
  Code: "",
};

interface Organization {
  Company: LookupProps;
  CompanyEmail: string;
  Branch: LookupProps;
  Division: LookupProps;
  Department: LookupProps;
  Section: LookupProps;
  Position: LookupProps;
  Designation: LookupProps;
}

const organizationValues: Organization = {
  Company: lookupPropValues,
  CompanyEmail: "",
  Branch: lookupPropValues,
  Division: lookupPropValues,
  Department: lookupPropValues,
  Section: lookupPropValues,
  Position: lookupPropValues,
  Designation: lookupPropValues,
};

export interface EmploymentRecordsNewPayload {
  Name: Name;
  EmploymentStatus: LookupProps;
  StartDate: string;
  AccessNo: string;
  Organization: Organization;
  Code: string;
  Guid: string;
  isComplete: boolean;
  id?: number;
}

export const employmentRecordNewValues: EmploymentRecordsNewPayload = {
  Name: nameValues,
  EmploymentStatus: lookupPropValues,
  StartDate: "",
  AccessNo: "",
  Organization: organizationValues,
  Code: "",
  Guid: "",
  isComplete: false,
};

export const useEmploymentRecordNewForm = () =>
  useForm<EmploymentRecordsNewPayload>({
    mode: "controlled",
    initialValues: employmentRecordNewValues,
  });
