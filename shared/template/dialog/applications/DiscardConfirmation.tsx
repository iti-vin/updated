/**
 * @version    HRDotNet(v.2.0.0)
 * @author     Hersvin Fred
 */

import { Text } from "@mantine/core";
import Confirmation from "@shared/ui/modals/confirmation";

export interface DiscardApplicationProps {
  opened: boolean;
  onClose: () => void;
  onContinue: () => void;
  onDiscard: () => void;

  type: "Request" | "Changes";
}

enum TypeEnum {
  Request = "Request",
  Changes = "Changes",
}

export default function DiscardConfirmation({
  opened,
  onClose,
  onContinue,
  onDiscard,
  type = "Request",
}: DiscardApplicationProps) {
  const title = `Discard ${type}?`;

  const changes = `There are unsaved changes.\nClosing now will discard all changes.`;
  const request = `This request hasn't been submitted. \nDiscarding will remove all entered data.`;

  return (
    <Confirmation
      opened={opened}
      onClose={onClose}
      variant="warning"
      title={title}
      description={
        <Text className="text-center whitespace-pre-line">{type === TypeEnum.Request ? request : changes}</Text>
      }
      yes={{ onClick: () => onDiscard(), title: "Discard" }}
      no={{ onClick: () => onContinue(), title: "Continue Editing" }}
    />
  );
}
