import { useForm } from "@mantine/form";

export interface ERTeamsFormProps {
  Team: ERTeamItems[];
}

export interface ERTeamItems {
  member: MemberProps;
  company: LookUpProps;
  branch: LookUpProps;
  department: LookUpProps;
}

interface MemberProps extends LookUpProps {
  code: string;
}

interface LookUpProps {
  id: number;
  name: string;
}

const lookUpValues: LookUpProps = {
  id: 0,
  name: "",
};

const memberValues: MemberProps = {
  code: "",
  ...lookUpValues,
};

export const erTeamItemValues: ERTeamItems = {
  member: memberValues,
  company: lookUpValues,
  branch: lookUpValues,
  department: lookUpValues,
};

export const erTemasFormValues: ERTeamsFormProps = {
  Team: [erTeamItemValues],
};

export const useEditERTeamsForm = () =>
  useForm<ERTeamsFormProps>({
    mode: "uncontrolled",
    initialValues: erTemasFormValues,
  });
