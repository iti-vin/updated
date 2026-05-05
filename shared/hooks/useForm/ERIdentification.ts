import { useForm } from "@mantine/form";

export interface ERIdentificationFormProps {
  TINNo: string;
  RDOCode: string;
  SSSNo: string;
  GSISNo: string;
  PassportNo: string;
  HDMFNo: string;
  PHICNo: string;
  DriversLicenseNo: string;
}

export const erIdentificationFormValues: ERIdentificationFormProps = {
  TINNo: "",
  RDOCode: "",
  SSSNo: "",
  GSISNo: "",
  PassportNo: "",
  HDMFNo: "",
  PHICNo: "",
  DriversLicenseNo: "",
};

export const useEditERIdentificationForm = () =>
  useForm<ERIdentificationFormProps>({
    mode: "uncontrolled",
    initialValues: erIdentificationFormValues,
  });
