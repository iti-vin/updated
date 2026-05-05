import Confirmation from "@shared/ui/modals/confirmation";
import { Text } from "@mantine/core";
import { useFiles201Store } from "../../../store";
import { discard, discardTitle } from "@shared/assets/data/discard-messages-confirmation.json";
import { ModalName } from "../../../constant";
import { actionBtn } from "@shared/assets/data/modal-name-action-label-btn.json";
import { useResetRecords } from "../../../utils";

export enum DiscardName {
  JobInfo = "job-information",
  Timekeeping = "timekeeping-information",
  Payroll = "payroll-information",
  Teams = "teams-information",
  OtherInfo = "other-information",
  Information = "profile-information",
  BasicInformation = "basic-information",
  Requirements = "requirements- information",
}

interface Props {
  onHandleDiscard: () => void;
  opened: boolean;
}

export function DiscardConfirmation({ opened, onHandleDiscard }: Props) {
  const store = useFiles201Store();

  const { resetRecords } = useResetRecords();

  const handleClose = () => {
    store.setDiscardConfirmation("");
  };

  const newEmployee = store.openDialog === ModalName.NewEmployee;
  const title = newEmployee ? discardTitle.create : discardTitle.edit;

  const handleDiscard = () => {
    store.setError("");
    onHandleDiscard();

    resetRecords();
  };

  return (
    <Confirmation
      opened={opened}
      onClose={handleClose}
      variant="warning"
      title={`${title}?`}
      yes={{ onClick: handleDiscard, title: `${title}` }}
      no={{ onClick: handleClose, title: actionBtn.continueEditing }}
      description={
        <Text className="text-center whitespace-pre-line">{newEmployee ? discard.create : discard.edit}</Text>
      }
    />
  );
}
