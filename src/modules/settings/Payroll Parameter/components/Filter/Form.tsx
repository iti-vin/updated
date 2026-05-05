import { useForm } from "@mantine/form";

interface FilterFormInterface {
  code: string | null;
  name: string | null;
  coverageDate: { DateFrom: string | null; DateTo: string | null };
  paymentFrequency: string | null;
  period: string | null;
  payDate: string | null;
  dateCreated: string | null;
  createdBy: string | null;
  status: string | null;
}
export const usePayrollParameterFilterForm = () => {
  return useForm<FilterFormInterface>({
    mode: "uncontrolled",
    initialValues: {
      code: null,
      name: null,
      coverageDate: { DateFrom: null, DateTo: null },
      paymentFrequency: null,
      period: null,
      payDate: null,
      dateCreated: null,
      createdBy: null,
      status: null,
    },
  });
};
