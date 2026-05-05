import { ModuleList } from "@/modules/settings/UserGroup/models/response/userGroup";
import { FormValidateInput, useForm } from "@mantine/form";

export interface UserGroupForm {
  id: number;
  userGroupName: string;
  referenceGroup: string;
  description: string;
  moduleList: ModuleList[];
}

export const userGroup: UserGroupForm = {
  id: 0,
  userGroupName: "",
  referenceGroup: "",
  description: "",
  moduleList: [],
};

export const useNewUserGroupForm = () =>
  useForm<UserGroupForm>({
    mode: "uncontrolled",
    initialValues: userGroup,
    validate: baseValidate,
  });

export const useEditUserGroupForm = () =>
  useForm<UserGroupForm>({
    mode: "uncontrolled",
    initialValues: userGroup,
    validate: baseValidate,
  });

export const baseValidate: FormValidateInput<UserGroupForm> = {
  userGroupName: (value) => {
    if (value === "") return "User Group Name is required";
    return null;
  },
};
