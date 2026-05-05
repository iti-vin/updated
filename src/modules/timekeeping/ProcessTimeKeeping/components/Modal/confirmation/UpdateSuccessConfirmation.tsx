import { Stack, Text } from "@mantine/core";
import { useProcessTkStore } from "../../../store";
import { ModalNames } from "@shared/assets/enums/Modal";
import Confirmation from "@shared/ui/modals/confirmation";
interface ModalProps {
  opened: boolean;
}
export function UpdateSuccesConfirmation({ opened }: ModalProps) {
  const { viewItems, setOpenConfirmation, requestData } = useProcessTkStore();

  const onHandleClose = () => {
    setOpenConfirmation(ModalNames.Empty);
  };

  const cutoffName = requestData.cutOff.period.name || viewItems.cutOff.period.name;
  return (
    <Confirmation
      opened={opened}
      onClose={onHandleClose}
      variant="success"
      title="Successfully Generated!"
      no={{ onClick: () => onHandleClose(), title: "Not Now" }}
      yes={{ onClick: () => {}, title: "Download Report" }}
      description={
        <Stack gap={0} p={10}>
          <Text>
            Timekeeping for <b>{cutoffName}</b> has been <br /> successfully generated. Would you like to <br />
            download the <b>Daily Scheduled Report (Summary)?</b>
          </Text>
        </Stack>
      }
    />
  );
}
