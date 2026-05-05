import Confirmation from "@shared/ui/modals/confirmation";
import { Text } from "@mantine/core";
import { useDashboardStore } from "../../../store";
import { ModalNames } from "@shared/assets/enums/Modal";
import useLeaveStore from "@/modules/menu/Leave/store/LeaveStore";
import { discard } from "@shared/assets/data/discard-messages-confirmation.json";
import { useNewRequestLeaveForm } from "@shared/hooks/useForm/LV";
import { useNewRequestCTOForm } from "@shared/hooks/useForm/CTO";
import { useCTOStore } from "@/modules/menu/CompensatoryTimeOff/store";

type LeaveFormValues = ReturnType<typeof useNewRequestLeaveForm>;
type CTOFormValues = ReturnType<typeof useNewRequestCTOForm>;

interface Props {
  onHandleDiscard: () => void;
  opened: boolean;
  leaveForm?: LeaveFormValues;
  ctoForm?: CTOFormValues;
}

export function DiscardConfirmation({ opened, onHandleDiscard, leaveForm, ctoForm }: Props) {
  const { setOpenConfirmation, openDialog, setError } = useDashboardStore();
  const { setLeaveParameter, setTwoDate, setFiles } = useLeaveStore();
  const { setTwoDate: CTOSetTwoDate, setFiles: CTOSetFiles } = useCTOStore();

  const handleClose = () => {
    setOpenConfirmation(ModalNames.Empty);
  };

  const handleDiscard = () => {
    if (openDialog === ModalNames.NewLeave) {
      leaveForm?.reset();
    } else if (openDialog === ModalNames.DiscardCTO) {
      ctoForm?.reset();
    }
    onHandleDiscard();
    setLeaveParameter({ name: "", id: 0, code: "" });
    setTwoDate([null, null]);
    setError("");
    CTOSetTwoDate([null, null]);
    setFiles("new", []);
    CTOSetFiles("new", []);
  };

  return (
    <Confirmation
      opened={opened}
      onClose={handleClose}
      variant="warning"
      title="Discard Request?"
      yes={{ onClick: handleDiscard, title: "Discard Request" }}
      no={{ onClick: handleClose, title: "Continue Editing" }}
      description={
        <Text className="text-center whitespace-pre-line">
          {openDialog === ModalNames.Edit ? discard.edit : discard.create}
        </Text>
      }
    />
  );
}
