import { useForm } from "@mantine/form";

export interface ProfileFormProps {
  Nationality: LookUp;
  Citizenship: LookUp;
  BirthDate: string;
  BirthPlace: string;
  Gender: LookUp;
  BloodType: LookUp;
  CivilStatus: LookUp;
  Religion: LookUp;
  Weight: number;
  Height: number;
  ContactNo: string;
  Email: string;
}

interface LookUp {
  Id: number;
  Name: string;
}

const LookUpValues: LookUp = {
  Id: 0,
  Name: "",
};

export const profileFormValues: ProfileFormProps = {
  Nationality: LookUpValues,
  Citizenship: LookUpValues,
  BirthDate: "",
  BirthPlace: "",
  Gender: LookUpValues,
  BloodType: LookUpValues,
  CivilStatus: LookUpValues,
  Religion: LookUpValues,
  Weight: 0,
  Height: 0,
  ContactNo: "",
  Email: "",
};

export const useEditPersonalInfoForm = () =>
  useForm<ProfileFormProps>({
    mode: "uncontrolled",
    initialValues: profileFormValues,
  });
