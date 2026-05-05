import { useChangeOfScheduleStore } from "../../../store";
import Confirmation from "@shared/ui/modals/confirmation";
import { ModalProps, Text } from "@mantine/core";
import { AbbreviatedMonthDateRange } from "@shared/utils/DateTimeUtils";
import { placeholder } from "shared/assets/data/placeholder.json";
interface RestDayProps extends ModalProps {
  onConfirm: () => void;
  onCancel: () => void;
}

export default function RestDay({ opened, onClose, onConfirm, onCancel }: RestDayProps) {
  const { setOpenConfirmation, restDayRange, setOpenRestDayEdit } = useChangeOfScheduleStore();

  const dateFrom = restDayRange?.[0] ? restDayRange[0] : "N/A";
  const dateTo = restDayRange?.[1] ? restDayRange[1] : "N/A";

  return (
    <Confirmation
      opened={opened}
      onClose={onClose}
      variant="warning"
      title="Mark as rest day?"
      description={
        <Text className="text-center">
          Are you sure you want to mark <br />
          <span className="font-semibold">{AbbreviatedMonthDateRange(dateFrom, dateTo)}</span> as your rest day?
        </Text>
      }
      yes={{
        onClick: () => {
          setOpenConfirmation("");
          setOpenRestDayEdit(false);
          onConfirm();
        },
        title: placeholder.isRestDay.placeholder,
      }}
      no={{
        onClick: () => {
          setOpenConfirmation("");
          setOpenRestDayEdit(false);
          onCancel();
        },
        title: "Back",
      }}
    />
  );
}
