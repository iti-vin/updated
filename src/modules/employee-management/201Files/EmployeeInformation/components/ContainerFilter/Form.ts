import { useForm } from "@mantine/form";

export interface EMProfileFilterPayload {
  Code: string;
  Name: string;
  DateField: string;
  DateFrom: string;
  DateTo: string;
  IsComplete: boolean;
  CompanyId: number;
  Designation: string;
  EmploymentStatusIds: number[];
  BranchIds: number[];
  DivisionIds: number[];
  DepartmentIds: number[];
  PositionIds: number[];
  SortBy: string;
  Page: number;
  PageSize: number;
}

export const emProfileFilterValues: EMProfileFilterPayload = {
  Code: "",
  Name: "",
  DateField: "",
  DateFrom: "",
  DateTo: "",
  IsComplete: false,
  CompanyId: 0,
  Designation: "",
  EmploymentStatusIds: [],
  BranchIds: [],
  DivisionIds: [],
  DepartmentIds: [],
  PositionIds: [],
  SortBy: "",
  Page: 1,
  PageSize: 10,
};

export const useEMProfileFilterForm = () =>
  useForm<EMProfileFilterPayload>({
    mode: "controlled",
    initialValues: emProfileFilterValues,
  });
