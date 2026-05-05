import { useForm } from "@mantine/form";

interface EROtherInfoFormItems {
  title: string;
  description: string;
}

export type EROtherInfoFormProps = EROtherInfoFormItems[];

export const erOtherInfoValues: EROtherInfoFormItems = {
  title: "",
  description: "",
};

export const erOtherInfoFormValues: EROtherInfoFormProps = [erOtherInfoValues];

export const useEditEROtherInfoForm = () =>
  useForm<EROtherInfoFormProps>({
    mode: "uncontrolled",
    initialValues: erOtherInfoFormValues,
  });
