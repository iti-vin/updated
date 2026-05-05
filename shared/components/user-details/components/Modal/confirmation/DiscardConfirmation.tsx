/**
 * @version    HRDotNet(v.2.0.0)
 * @author     Hersvin Fred De La Cruz Labastida
 */

import Confirmation from "@shared/ui/modals/confirmation";
import { ModalProps, Text } from "@mantine/core";
import { useEmployeeProfileStore } from "@shared/components/user-details/store";

export enum DiscardEdit {
  EditInformation = "DiscardEditInformation",
  BasicInfo = "DiscardBasicInfo",
  AddressInfo = "DiscardAddressInfo",
}

interface Props extends ModalProps {
  onHandleDiscard: () => void;
}

export default function DiscardConfirmation({ ...props }: Props) {
  const { setDiscardEditInformation } = useEmployeeProfileStore();
  return (
    <Confirmation
      opened={props.opened}
      onClose={props.onClose}
      variant="warning"
      title="Discard Request?"
      yes={{ onClick: props.onHandleDiscard, title: "Discard Request" }}
      no={{ onClick: () => setDiscardEditInformation(""), title: "Continue Editing" }}
      description={
        <Text className="text-center" children="There are unsaved changes. Closing now will discard all changes." />
      }
    />
  );
}
