import Alert from "@shared/ui/modals/alert";
import { ReactNode } from "react";
import { useProfileStore } from "../../../store";
import { profileFormValues } from "@shared/hooks/useForm/Profile";

interface Props {
  title: string;
  message: ReactNode;
  opened: boolean;
}

export enum AlertName {
  Personalnfo = "Personalnfo",
  AddressInfo = "AddressInfo",
  IdentificationsInfo = "IdentificationsInfo",
  FamilyInfo = "FamilyInfo",
  OthersInfo = "OthersInfo",
  ContactPersons = "ContacPersons",
  Dependents = "Dependents",
  EducationalAttainment = "EducationalAttainment",
  EmploymentHistory = "EmploymentHistory",
}

export default function SuccessAlert({ opened, title, message }: Props) {
  const { ...props } = useProfileStore();
  const handleClose = () => {
    props.setRequestedPersonalData(profileFormValues);
    props.setSuccessAlert("");
  };
  return (
    <Alert
      opened={opened}
      onClose={handleClose}
      variant="success"
      title={title}
      description={message}
      confirm={{ onClick: handleClose, title: "Done" }}
    />
  );
}
