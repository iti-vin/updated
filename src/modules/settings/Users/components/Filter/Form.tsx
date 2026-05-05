import { useForm } from "@mantine/form";

export interface UserFilterForm {
  Code: string | null;
  Name: string | null;
  Username: string | null;
  UserGroup: string | null;
  CreatedBy: string | null;
  DateCreated: string | null;
  LastLogin: string | null;
  Status: string | null;
}
export const useFilterForm = () => {
  return useForm<UserFilterForm>({
    mode: "uncontrolled",
    initialValues: {
      Code: null,
      Name: null,
      Username: null,
      UserGroup: null,
      CreatedBy: null,
      DateCreated: null,
      LastLogin: null,
      Status: null,
    },
  });
};
