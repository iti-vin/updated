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
import { ModalNames } from "@shared/assets/enums/Modal";
import { displayErrors } from "@shared/hooks/useError";
import { useNewRequestOffForm } from "@shared/hooks/useForm/OFF";
import { actionBtn, title } from "@shared/assets/data/modal-name-action-label-btn.json";

type NewRequestFormValues = ReturnType<typeof useNewRequestOffForm>;

interface SummaryRequestProps extends ModalProps {
  newForm: NewRequestFormValues;
}

export default function SummaryRequest({ opened, onClose, buttonClose, newForm }: SummaryRequestProps) {
  const {
    requestData,
    formData,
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
    setOpenAlert(ModalNames.New);
    clearFiles("new");
    queryClient.invalidateQueries({ queryKey: ["offset", "request"] });
    queryClient.invalidateQueries({ queryKey: ["offset", "filings"] });
    queryClient.invalidateQueries({ queryKey: ["suggested_ot_date"] });
    queryClient.invalidateQueries({ queryKey: ["suggested_off_date"] });
    setOpenDialog(ModalNames.Empty);
    onClose();
    newForm.reset();
    setOffDate({ offDate: "", shiftSchedule: "", actualIn: "", actualOut: "" });
    setRequestData(RequestDataValues);
    setSelectedOffDate(null);
  };

  const onHandleBack = () => {
    setOpenConfirmation(ModalNames.Empty);
    setOpenDialog(ModalNames.New);
    buttonClose!();
  };

  const { mutate: createOvertime, isPending } = useMutation({
    mutationFn: async () => OffsetServices.createOFFRequest(formData),
    onSuccess: () => onHandleSubmit(),
    onError: (error: { response: { data: ValidationErrorResponse }; status: number }) => {
      const messages = displayErrors(error);
      setError(messages);
      setOpenDialog(ModalNames.New);
      setOpenConfirmation(ModalNames.Empty);
    },
  });

  return (
    <Confirmation
      opened={opened}
      onClose={onHandleBack}
      variant="warning"
      title={title.submitRequest}
      isLoading={isPending}
      yes={{ onClick: () => createOvertime(), title: actionBtn.confirm }}
      no={{ onClick: () => onHandleBack(), title: actionBtn.back }}>
      <Stack className="w-full h-full gap-2">
        <Details
          direction="row"
          label="Offset Date: "
          value={DateTimeUtils.getIsoDateFullWord(requestData.DateFiled!)}
        />
        <Details direction="row" label="Schedule: " value={requestData.Shift} />

        <Details
          direction="row"
          label="Actual Offset In and Out:"
          value={DateTimeUtils.twoTimeRangeFormat(requestData.Actual.TimeIn!, requestData.Actual.TimeOut!)}
        />
        <Details
          direction="row"
          label="Offset From and To:"
          value={DateTimeUtils.twoTimeRangeFormat(requestData.Requested.TimeIn!, requestData.Requested.TimeOut!)}
        />

        <Details direction="row" label="Reference No:" value={requestData.Reference || ""} />
      </Stack>
    </Confirmation>
  );
}
