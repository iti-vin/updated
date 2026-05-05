import { Stack } from "@mantine/core";
import { ModalNames } from "@shared/assets/enums/Modal";
import { ModalProps } from "@shared/assets/types/Modal";
import { useGlobalStore } from "@shared/store";
import Details from "@shared/ui/display/Details";
import Confirmation from "@shared/ui/modals/confirmation";
import { MonthDateSameDay } from "@shared/utils/DateTimeUtils";
import { useHolidayStore } from "../../../store/store";
import { useEditHolidayForm } from "@shared/hooks/useForm/Holiday";

type EditHolidayFormValues = ReturnType<typeof useEditHolidayForm>;

interface SummaryDetailsProps extends ModalProps {
  editForm: EditHolidayFormValues;
}

export default function SummaryDetails({ opened, onClose, editForm }: SummaryDetailsProps) {
  const { setOpenConfirmation, setOpenAlert, setOpenDialog, holidayData } = useHolidayStore();
  const { setTwoDate } = useGlobalStore();

  const onHandleUpdate = () => {
    setOpenConfirmation(ModalNames.Empty);
    setOpenAlert(ModalNames.UpdateSuccess);
    // queryClient.invalidateQueries({ queryKey: ["missedLog", "request"] });
    // setRequestData(filingRequestMLValues);
    editForm.reset();
    setTwoDate([null, null]);
  };

  const onHandleBack = () => {
    setOpenConfirmation(ModalNames.Empty);
    setOpenDialog(ModalNames.Edit);
    onClose();
  };

  //   const { mutate: updateMissedLog, isPending } = useEditMissedLog({
  //     id: viewItems.filing.id,
  //     formData: formData,
  //     onSuccess: onHandleUpdate,
  //   });

  return (
    <Confirmation
      opened={opened}
      onClose={onHandleBack}
      variant="warning"
      title="Update Record?"
      //   isLoading={isPending}
      yes={{ onClick: onHandleUpdate, title: "Confirm" }}
      no={{ onClick: onHandleBack, title: "Keep Editing" }}>
      <Stack className="w-full h-full p-4">
        <Details direction="row" label="Holiday Code:" value={holidayData.code} />
        <Details direction="row" label="Holiday Name:" value={holidayData.name} />
        <Details
          direction="row"
          label="Holiday Date:"
          value={`${MonthDateSameDay(holidayData.holidayDate.DateFrom, holidayData.holidayDate.DateTo)}`}
        />
        <Details direction="row" label="Holiday Type" value={holidayData.type} />
        <Details direction="row" label="Location" value={holidayData.location} />
        <Details direction="row" label="Repeat" value={holidayData.repeat} />
      </Stack>
    </Confirmation>
  );
}
