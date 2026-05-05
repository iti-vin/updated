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
import { useFileOnBehalfRequestOffForm } from "@shared/hooks/useForm/OFF";

type OnBehalfFormValues = ReturnType<typeof useFileOnBehalfRequestOffForm>;

interface SummaryOnBehalfProps extends ModalProps {
  fileOnBehalfForm: OnBehalfFormValues;
}

export default function SummaryOnBehalf({ opened, onClose, buttonClose, fileOnBehalfForm }: SummaryOnBehalfProps) {
  const {
    requestData,
    formData,
    employee,
    clearFiles,
    setError,
    setOpenConfirmation,
    setOpenDialog,
    setOpenAlert,
    setRequestData,
    setOffDate,
    setEmployee,
    setSelectedEmployee,
  } = useOffsetStore();

  const onHandleSubmit = () => {
    setOpenConfirmation(ModalNames.Empty);
    setOpenAlert(ModalNames.SubmitSuccessOnBehalf);

    queryClient.invalidateQueries({ queryKey: ["offset", "filings"] });
    queryClient.invalidateQueries({ queryKey: ["suggested_employee_ot_date"] });
    queryClient.invalidateQueries({ queryKey: ["suggested_employee_off_date"] });
    setOpenDialog(ModalNames.Empty);
    onClose();
    clearFiles("onBehalf");
    fileOnBehalfForm.reset();
    setEmployee({ id: 0, name: "" });
    setSelectedEmployee([]);
    setOffDate({ offDate: "", shiftSchedule: "", actualIn: "", actualOut: "" });
    setRequestData(RequestDataValues);
  };

  const onHandleBack = () => {
    setOpenConfirmation(ModalNames.Empty);
    setOpenDialog(ModalNames.OnBehalf);
    buttonClose?.();
  };

  const { mutate: onBehalfOvertime, isPending } = useMutation({
    mutationFn: async () => OffsetServices.createOFFFileOnBehalf(formData),
    onSuccess: () => onHandleSubmit(),
    onError: (error: { response: { data: ValidationErrorResponse }; status: number }) => {
      const messages = displayErrors(error);
      setError(messages);
      setOpenDialog(ModalNames.OnBehalf);
      setOpenConfirmation(ModalNames.Empty);
    },
  });

  return (
    <Confirmation
      opened={opened}
      onClose={onHandleBack}
      variant="warning"
      title="Submit Request?"
      isLoading={isPending}
      yes={{ onClick: () => onBehalfOvertime(), title: "Submit" }}
      no={{ onClick: () => onHandleBack(), title: "Back" }}>
      <Stack className="w-full h-full gap-2">
        <Details direction="row" label="Employee Name :" value={employee.name} />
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
