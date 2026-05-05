import { useForm } from "@mantine/form";

export type ERContactFormProps = ERContactItems[];

export interface ERContactItems {
  name: string;
  address: string;
  contactNo: string;
  relationship: string;
}

export const erContactItemValues: ERContactItems = {
  name: "",
  address: "",
  contactNo: "",
  relationship: "",
};

export const erContactFormValues: ERContactFormProps = [erContactItemValues];

export const useEditERContactForm = () =>
  useForm<ERContactFormProps>({
    mode: "uncontrolled",
    initialValues: erContactFormValues,
  });
