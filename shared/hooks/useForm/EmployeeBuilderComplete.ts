import { useForm } from "@mantine/form";

export interface EmployeeBuilderCompletePayload {
  id: number;
}

export const useEmployeeBuilderCompleteForm = () =>
  useForm<EmployeeBuilderCompletePayload>({
    mode: "controlled",
    initialValues: { id: 0 },
  });
