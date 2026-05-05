/**
 * @version    HRDotNet(v.2.0.0)
 * @author     Hersvin Fred De La Cruz Labastida
 */

import Confirmation from "@shared/ui/modals/confirmation";
import { ModalProps, Stack } from "@mantine/core";
import { useCTOStore } from "../../../store";
import Details from "@shared/ui/display/Details";
import { DateTimeUtils } from "@shared/utils/DateTimeUtils";
import { useMutation } from "@tanstack/react-query";
import { CTOServices } from "../../../services/api";
import { ctoRequestValues, useFilingOnBehalfForm } from "@shared/hooks/useForm/CTO";
import { ValidationErrorResponse } from "@shared/assets/types/Error";
import { displayErrors } from "@shared/hooks/useError";
import { ModalNames } from "@shared/assets/enums/Modal";
import { queryClient } from "@/services/client";
import { EmployeeValues } from "@shared/api/lookups/employee";

type FilingOnBehalForm = ReturnType<typeof useFilingOnBehalfForm>;
interface RestDayProps extends ModalProps {
  fileOnBehalfForm: FilingOnBehalForm;
}

export default function SummaryOnBehalf({ opened, fileOnBehalfForm }: RestDayProps) {
  const {
    setOpenConfirmation,
    setOpenAlert,
    setOpenDialog,
    setError,
    requestData,
    formData,
    clearFiles,
    setRequestData,
    setTwoDate,
    setSelectedEmployee,
    setTotalCredits,
  } = useCTOStore();

  const onHandleSubmit = () => {
    queryClient.invalidateQueries({ queryKey: ["cto", "filings"] });
    queryClient.invalidateQueries({ queryKey: ["cto", "request"] });
    queryClient.invalidateQueries({ queryKey: ["all_cto_credits_by_id"] });
    setOpenConfirmation(ModalNames.Empty);
    setOpenAlert(ModalNames.OnBehalf);
    setOpenDialog(ModalNames.Empty);
    fileOnBehalfForm.reset();
    setRequestData(ctoRequestValues);
    setTwoDate([null, null]);
    clearFiles("onBehalf");
    setSelectedEmployee([EmployeeValues]);
    setTotalCredits(0);
  };

  const onHandleBack = () => {
    setOpenConfirmation(ModalNames.Empty);
    setOpenDialog(ModalNames.OnBehalf);
  };

  const { mutate: filingBehalf, isPending } = useMutation({
    mutationFn: async () => CTOServices.createFilingOnBehalf(formData),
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
      yes={{ onClick: () => filingBehalf(), title: "Submit" }}
      no={{ onClick: () => onHandleBack(), title: "Back" }}
      children={
        <Stack className="w-full h-full p-4">
          <Details
            direction="row"
            label="Leave Period:"
            value={DateTimeUtils.toDateRange(requestData.DateFiled.DateFrom!, requestData.DateFiled.DateTo!)}
          />
          <Details direction="row" label="Leave Option:" value={requestData.LeaveOption.Name} />
          <Details direction="row" label="Reference No:" value={requestData.ReferenceNo} />
        </Stack>
      }
    />
  );
}
