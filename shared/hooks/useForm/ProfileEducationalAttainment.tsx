import { useForm } from "@mantine/form";
import { LookUpResponse, LookUpResponseValues } from "@shared/assets/types/Global";

export interface ProfileEducationalAttainmentItem {
  school: string;
  course: string;
  yearFrom: string;
  yearTo: string;
  address: string;
  attainment: LookUpResponse;
  attainmentStatus: LookUpResponse;
}
export type ProfileEducationalAttainmentProps = ProfileEducationalAttainmentItem[];

export const profileEducationalFormValues: ProfileEducationalAttainmentProps = [
  {
    school: "",
    course: "",
    yearFrom: "",
    yearTo: "",
    address: "",
    attainment: LookUpResponseValues,
    attainmentStatus: LookUpResponseValues,
  },
];

export const useEditEducationalForm = () =>
  useForm<ProfileEducationalAttainmentProps>({
    mode: "uncontrolled",
    initialValues: profileEducationalFormValues,
  });
