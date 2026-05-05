import { useForm } from "@mantine/form";

export interface EPInformationProps {
  Code: string;
  AccessNo: string;
  Reviewer: LookUpProps;
  Approver: LookUpProps;
  Scheduler: LookUpProps;
}

interface LookUpProps {
  Id: number;
  Name: string;
}

const lookUpValues: LookUpProps = {
  Id: 0,
  Name: "",
};

export const epInformationValues: EPInformationProps = {
  Code: "",
  AccessNo: "",
  Reviewer: lookUpValues,
  Approver: lookUpValues,
  Scheduler: lookUpValues,
};

export const useEditEPInformationForm = () =>
  useForm<EPInformationProps>({
    mode: "controlled",
  });
