import { useForm } from "@mantine/form";

interface LookUpProps {
  Name: string;
  BirthDate: string;
  Occupation: string;
  Employer: string;
}

export interface ProfileFamilyProps {
  Father: LookUpProps;
  Mother: LookUpProps;
  Spouse: LookUpProps;
}

const lookUpProps = {
  Name: "",
  BirthDate: "",
  Occupation: "",
  Employer: "",
};

export const profileFamilyValues: ProfileFamilyProps = {
  Father: lookUpProps,
  Mother: lookUpProps,
  Spouse: lookUpProps,
};

export const useEditFamilyForm = () =>
  useForm<ProfileFamilyProps>({
    mode: "uncontrolled",
    initialValues: profileFamilyValues,
  });
