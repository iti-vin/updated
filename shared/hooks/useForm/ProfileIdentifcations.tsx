import { useForm } from "@mantine/form";

export interface ProfileIdentificationsProps {
  TINNo: string;
  RDOCode: string;
  SSSNo: string;
  GSISNo: string;
  PassportNo: string;
  HDMFNo: string;
  PHICNo: string;
  DriversLicenseNo: string;
}

export const profileIdentificationValues: ProfileIdentificationsProps = {
  TINNo: "",
  RDOCode: "",
  SSSNo: "",
  GSISNo: "",
  PassportNo: "",
  HDMFNo: "",
  PHICNo: "",
  DriversLicenseNo: "",
};

export const useEditIdentificationsInfoForm = () =>
  useForm<ProfileIdentificationsProps>({
    mode: "uncontrolled",
    initialValues: profileIdentificationValues,
  });
