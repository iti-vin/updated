import { ModalProps, Stack } from "@mantine/core";
import Details from "@shared/ui/display/Details";
import Confirmation from "@shared/ui/modals/confirmation";
import { MonthDateSameDay } from "@shared/utils/DateTimeUtils";
import { ModalNames } from "@shared/assets/enums/Modal";
import { useHolidayStore } from "../../../store/store";
import { useGlobalStore } from "@shared/store";
import { useNewHolidayForm } from "@shared/hooks/useForm/Holiday";
// import { useCreateRequestLeave } from "../../../hooks/useMutation";

type NewFormValues = ReturnType<typeof useNewHolidayForm>;

interface SummaryNewHolidayProps extends ModalProps {
  newForm: NewFormValues;
}

export default function SummaryNewHoliday({ opened, onClose, newForm }: SummaryNewHolidayProps) {
  const { holidayData, setOpenDialog, setOpenAlert, setOpenConfirmation } = useHolidayStore();
  const { setTwoDate } = useGlobalStore();

  //   const { mutate: createLeave, isPending } = useCreateRequestLeave({
  //     formData: formData,
  //     onSuccess: () => onHandleSubmit(),
  //   });

  const onHandleSubmit = () => {
    // queryClient.invalidateQueries({ queryKey: ["leave", "request"] });
    setOpenConfirmation(ModalNames.Empty);
    setOpenAlert(ModalNames.SubmitSuccess);
    newForm.reset();
    setTwoDate([null, null]);
  };

  const onHandleBack = () => {
    setOpenConfirmation(ModalNames.Empty);
    setOpenDialog(ModalNames.New);
    onClose();
  };

  return (
    <Confirmation
      opened={opened}
      onClose={onHandleBack}
      variant="warning"
      title="Save Record?"
      //   isLoading={isPending}
      yes={{ onClick: () => onHandleSubmit(), title: "Submit" }}
      no={{ onClick: () => onHandleBack(), title: "Back" }}>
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
