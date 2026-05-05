import { useForm } from "@mantine/form";

export interface EmployeebUilderJobPayload {
  EmploymentStatus: LookupProps;
  StartDate: string;
  Organization: Organization;
  AccessNo: string;
  PayrollGroup: LookupProps;
  Union: LookupProps;
  IsRequiredToLog: boolean;
  Code: string;
  Guid: string;
  isComplete: string;
}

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

interface LookupProps {
  Id: number;
  Name: string;
  Code?: string;
}

const lookupValues: LookupProps = {
  Id: 0,
  Name: "",
  Code: "",
};

export interface EmployeebUilderJobPayload {
  EmploymentStatus: LookupProps;
  StartDate: string;
  Organization: Organization;
  AccessNo: string;
  PayrollGroup: LookupProps;
  Union: LookupProps;
  IsRequiredToLog: boolean;
  Code: string;
  Guid: string;
  isComplete: string;
}

const organizationValues: Organization = {
  Company: lookupValues,
  CompanyEmail: "",
  Branch: lookupValues,
  Division: lookupValues,
  Department: lookupValues,
  Section: lookupValues,
  Position: lookupValues,
  Designation: lookupValues,
};

export const employeebUilderJobValues: EmployeebUilderJobPayload = {
  EmploymentStatus: lookupValues,
  StartDate: "",
  Organization: organizationValues,
  AccessNo: "",
  PayrollGroup: lookupValues,
  Union: lookupValues,
  IsRequiredToLog: false,
  Code: "",
  Guid: "",
  isComplete: "",
};

export const useEmployeeBuilderJobForm = () =>
  useForm<EmployeebUilderJobPayload>({
    mode: "controlled",
    initialValues: employeebUilderJobValues,
  });
