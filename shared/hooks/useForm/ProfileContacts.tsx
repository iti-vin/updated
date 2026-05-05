import { useForm } from "@mantine/form";

export interface ProfileContactItems {
  name: string;
  address: string;
  contactNo: string;
  relationship: string;
}
export type ProfileContactsProps = ProfileContactItems[];

export const profileContactsValues: ProfileContactsProps = [
  {
    name: "",
    address: "",
    contactNo: "",
    relationship: "",
  },
];

export const useEditContactsForm = () =>
  useForm<ProfileContactsProps>({
    mode: "uncontrolled",
    initialValues: profileContactsValues,
  });
