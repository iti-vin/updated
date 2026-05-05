import { useForm } from "@mantine/form";

export interface ERJobInfoFormProps {
  PayrollGroup: LookUpProps;
  UnionMember: LookUpProps;
  IsNotRequiredToLog: string | boolean;
}

interface LookUpProps {
  Id: number;
  Name: string;
}

const lookUpValues: LookUpProps = {
  Id: 0,
  Name: "",
};

export const erJobInfoFormValues: ERJobInfoFormProps = {
  PayrollGroup: lookUpValues,
  UnionMember: lookUpValues,
  IsNotRequiredToLog: "",
};

export const useEditERJobInfoForm = () =>
  useForm<ERJobInfoFormProps>({
    mode: "controlled",
    initialValues: erJobInfoFormValues,
  });
