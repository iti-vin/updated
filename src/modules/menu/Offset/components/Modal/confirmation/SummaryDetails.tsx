import { Stack } from "@mantine/core";
import { ModalProps } from "@shared/assets/types/Modal";
import Details from "@shared/ui/display/Details";
import Confirmation from "@shared/ui/modals/confirmation";
import { useMutation } from "@tanstack/react-query";
import { OffsetServices } from "../../../services/api";
import { ValidationErrorResponse } from "@shared/assets/types/Error";
import { useOffsetStore } from "../../../store";
import { DateTimeUtils } from "@shared/utils/DateTimeUtils";
import { queryClient } from "@/services/client";
import { RequestDataValues } from "../../../models/request";
import { useEditRequestOffForm } from "@shared/hooks/useForm/OFF";
import { ModalNames } from "@shared/assets/enums/Modal";
import { displayErrors } from "@shared/hooks/useError";
import { actionBtn, title } from "@shared/assets/data/modal-name-action-label-btn.json";

type NewRequestFormValues = ReturnType<typeof useEditRequestOffForm>;

interface SummaryRequestProps extends ModalProps {
  editForm: NewRequestFormValues;
}

export default function SummaryDetails({ opened, onClose, editForm }: SummaryRequestProps) {
  const {
    requestData,
    formData,
    singleItem,
    clearFiles,
    setError,
    setOpenConfirmation,
    setOpenDialog,
    setOpenAlert,
    setRequestData,
    setOffDate,
    setSelectedOffDate,
  } = useOffsetStore();

  const onHandleSubmit = () => {
    setOpenConfirmation(ModalNames.Empty);
    setOpenAlert(ModalNames.Edit);
    queryClient.invalidateQueries({ queryKey: ["offset", "request"] });
    queryClient.invalidateQueries({ queryKey: ["suggested_ot_date"] });
    queryClient.invalidateQueries({ queryKey: ["suggested_off_date"] });
    onClose();
    editForm.reset();
    clearFiles("edit");
    setOffDate({ offDate: "", shiftSchedule: "", actualIn: "", actualOut: "" });
    setRequestData(RequestDataValues);
    setSelectedOffDate(null);
  };

  const onHandleBack = () => {
    setOpenConfirmation(ModalNames.Empty);
    setOpenDialog(ModalNames.Edit);
  };

  const { mutate: createOvertime, isPending } = useMutation({
    mutationFn: async () => OffsetServices.updateOFFRequest(singleItem.filing.id, formData),
    onSuccess: () => onHandleSubmit(),
    onError: (error: { response: { data: ValidationErrorResponse }; status: number }) => {
      const messages = displayErrors(error);
      setError(messages);
      setOpenDialog(ModalNames.Edit);
      setOpenConfirmation(ModalNames.Empty);
    },
  });

  return (
    <Confirmation
      opened={opened}
      onClose={onHandleBack}
      variant="warning"
      title={title.updateRequest}
      isLoading={isPending}
      yes={{ onClick: () => createOvertime(), title: actionBtn.confirm }}
      no={{ onClick: () => onHandleBack(), title: actionBtn.keepEditing }}>
      <Stack className="w-full h-full gap-2">
        <Details
          direction="row"
          label="Offset Date: "
          value={DateTimeUtils.getIsoDateFullWord(requestData.DateFiled!)}
        />
        <Details direction="row" label="Schedule: " value={requestData.Shift} />

        <Details
          direction="row"
          label="Actual OFF In and Out:"
          value={DateTimeUtils.twoTimeRangeFormat(requestData.Actual.TimeIn!, requestData.Actual.TimeOut!)}
        />
        <Details
          direction="row"
          label="OFF From and To:"
          value={DateTimeUtils.twoTimeRangeFormat(requestData.Requested.TimeIn!, requestData.Requested.TimeOut!)}
        />
        <Details direction="row" label="Reference No:" value={requestData.Reference || ""} />
      </Stack>
    </Confirmation>
  );
}
