import { useForm } from "@mantine/form";

export interface ERBasicInformationFormProps {
  Nationality: FormProps;
  Citizenship: FormProps;
  BirthDate: string;
  BirthPlace: string;
  Gender: FormProps;
  BloodType: FormProps;
  CivilStatus: FormProps;
  Religion: FormProps;
  Weight: number | null;
  Height: number | null;
  ContactNo: string;
  TelephoneNo: string;
  Email: string;
  MobileNo: string;
}

interface FormProps {
  Id: number;
  Name: string;
}

const formPropValues: FormProps = {
  Id: 0,
  Name: "",
};

export const erBasicInformationFormValues: ERBasicInformationFormProps = {
  Nationality: formPropValues,
  Citizenship: formPropValues,
  BirthDate: "",
  BirthPlace: "",
  Gender: formPropValues,
  BloodType: formPropValues,
  CivilStatus: formPropValues,
  Religion: formPropValues,
  Weight: null,
  Height: null,
  ContactNo: "",
  TelephoneNo: "",
  Email: "",
  MobileNo: "",
};

export const useEditERBasicInfoForm = () =>
  useForm<ERBasicInformationFormProps>({
    mode: "controlled",
    initialValues: erBasicInformationFormValues,
  });
