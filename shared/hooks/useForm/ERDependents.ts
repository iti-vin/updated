import { useForm } from "@mantine/form";

export type ERDependentFormProps = ERDependentItem[];

export interface ERDependentItem {
  name: string;
  relationship: string;
  birthDate: string;
  gender: FormProps;
  civilStatus: FormProps;
  studying: boolean;
}

interface FormProps {
  id: number;
  name: string;
}

const formPropValues: FormProps = {
  id: 0,
  name: "",
};

export const erDependentItemValues: ERDependentItem = {
  name: "",
  relationship: "",
  birthDate: "",
  gender: formPropValues,
  civilStatus: formPropValues,
  studying: false,
};

export const erDependentsFormValues: ERDependentFormProps = [erDependentItemValues];

export const useEditERDependentForm = () =>
  useForm<ERDependentFormProps>({
    mode: "uncontrolled",
    initialValues: erDependentsFormValues,
  });
