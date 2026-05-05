import { useForm } from "@mantine/form";
import { LookUpResponse, LookUpResponseValues } from "@shared/assets/types/Global";

export interface ProfileAddressItems {
  unit: string;
  street: string;
  subdivision: string;
  barangay: string;
  city: string;
  zipCode: LookUpResponse;
  landline: string;
  isPermanent: boolean;
}

export type ProfileAddressFormProps = ProfileAddressItems[];

export const profileAddressItemValues: ProfileAddressItems = {
  unit: "",
  street: "",
  subdivision: "",
  barangay: "",
  city: "",
  zipCode: LookUpResponseValues,
  landline: "",
  isPermanent: false,
};

export const profileAddressFormValues: ProfileAddressFormProps = [profileAddressItemValues];

export const useEditProfileAddressForm = () =>
  useForm<ProfileAddressFormProps>({
    mode: "uncontrolled",
    initialValues: profileAddressFormValues,
  });
