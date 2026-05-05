import Confirmation from "@shared/ui/modals/confirmation";
import { Text } from "@mantine/core";
import { useProfileStore } from "../../../store";

export enum DiscardName {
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

interface Props {
  onHandleDiscard: () => void;
  opened: boolean;
}

export function DiscardConfirmation({ opened, onHandleDiscard }: Props) {
  const { ...props } = useProfileStore();

  const handleClose = () => {
    props.setDiscardConfirmation("");
  };

  return (
    <Confirmation
      opened={opened}
      onClose={handleClose}
      variant="warning"
      title="Discard Request?"
      yes={{ onClick: onHandleDiscard, title: "Discard Request" }}
      no={{ onClick: handleClose, title: "Continue Editing" }}
      description={
        <Text>
          There are unsaved changes. <br /> Closing now will discard all changes.
        </Text>
      }
    />
  );
}
