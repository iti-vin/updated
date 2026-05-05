import { useForm } from "@mantine/form";

export type ERAddressFormProps = ERAddressItems[];

export interface ERAddressItems {
  unit: string;
  street: string;
  subdivision: string;
  barangay: string;
  city: string;
  zipCode: FormProps;
  landline: string;
  mobileNo: string;
  isPermanent: boolean;
}

interface FormProps {
  id: number;
  name: string;
}

const formPropValues: FormProps = {
  id: 0,
  name: "",
};

export const erAddressItems: ERAddressItems = {
  unit: "",
  street: "",
  subdivision: "",
  barangay: "",
  city: "",
  zipCode: formPropValues,
  landline: "",
  mobileNo: "",
  isPermanent: false,
};

export const erAddressFormValues: ERAddressFormProps = [erAddressItems];

export const useEditERAddressForm = () =>
  useForm<ERAddressFormProps>({
    mode: "uncontrolled",
    initialValues: erAddressFormValues,
  });
