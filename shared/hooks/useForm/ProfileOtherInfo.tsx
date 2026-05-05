import { useForm } from "@mantine/form";

export interface ProfileOtherInfoItem {
  title: string;
  description: string;
}

export type ProfileOtherInfoProps = ProfileOtherInfoItem[];

export const profileOtherInfoFormValues: ProfileOtherInfoProps = [{ title: "", description: "" }];

export const useEditOtherInfoForm = () =>
  useForm<ProfileOtherInfoProps>({
    mode: "uncontrolled",
    initialValues: profileOtherInfoFormValues,
  });
