import { useForm } from "@mantine/form";

export interface ERFamilyFormProps {
  Father: FormProps;
  Mother: FormProps;
  Spouse: {
    Name: string;
    BirthDate: string;
    Occupation: string;
    Employer: string;
  };
}

interface FormProps {
  Name: string;
  BirthDate: string;
  Occupation: string;
}

export const formPropValues: FormProps = {
  Name: "",
  BirthDate: "",
  Occupation: "",
};

export const erFamilyFormValue: ERFamilyFormProps = {
  Father: formPropValues,
  Mother: formPropValues,
  Spouse: {
    Name: "",
    BirthDate: "",
    Occupation: "",
    Employer: "",
  },
};

export const useEditERFamilyForm = () =>
  useForm<ERFamilyFormProps>({
    mode: "uncontrolled",
    initialValues: erFamilyFormValue,
  });
