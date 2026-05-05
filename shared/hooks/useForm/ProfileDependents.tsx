import { useForm } from "@mantine/form";
import { LookUpResponse, LookUpResponseValues } from "@shared/assets/types/Global";

export interface ProfileDependentItems {
  name: string;
  relationship: string;
  birthDate: string;
  gender: LookUpResponse;
  civilStatus: LookUpResponse;
  studying: boolean;
}
export type ProfileDependentsProps = ProfileDependentItems[];

export const profileDependentsFormValues: ProfileDependentsProps = [
  {
    name: "",
    relationship: "",
    birthDate: "",
    gender: LookUpResponseValues,
    civilStatus: LookUpResponseValues,
    studying: false,
  },
];

export const useEditDependentsForm = () =>
  useForm<ProfileDependentsProps>({
    mode: "uncontrolled",
    initialValues: profileDependentsFormValues,
  });
