import { useForm } from "@mantine/form";

export interface EmployeeMovementFilters {
  documentNo: string | null;
  name: string | null;
  code: string | null;

  movementTypeIds: number[] | null;
  docStatusIds: number[] | null;
}

export const employeeMovementFilter: EmployeeMovementFilters = {
  documentNo: null,
  name: null,
  code: null,

  movementTypeIds: null,
  docStatusIds: null,
};

export const useEmployeeMovementFilterForm = () => {
  return useForm<EmployeeMovementFilters>({
    mode: "uncontrolled",
    initialValues: employeeMovementFilter,
  });
};
