/**
 * @version    HRDotNet(v.2.0.0)
 * @author     Hersvin Fred
 */

import { Stack } from "@mantine/core";
import { queryClient } from "@/services/client";
import Details from "@shared/ui/display/Details";
import { ModalProps } from "@shared/assets/types/Modal";
import { ModalNames } from "@shared/assets/enums/Modal";
import Confirmation from "@shared/ui/modals/confirmation";
import { DateTimeUtils } from "@shared/utils/DateTimeUtils";
import { useFileOnBehalfRequestOTForm } from "@shared/hooks/useForm/OT";

import { useOvertimeStore } from "../../../store";
import { useOnBehalfRequestOT } from "../../../api/mutation";
import { RequestDataValues } from "../../../models/request";
import { suggestedOvertimeDate } from "../../../models/response";

type FileOnBehalfForm = ReturnType<typeof useFileOnBehalfRequestOTForm>;

interface SummaryOnBehalfProps extends ModalProps {
  fileOnBehalfForm: FileOnBehalfForm;
}

export default function SummaryOnBehalf({ opened, onClose, buttonClose, fileOnBehalfForm }: SummaryOnBehalfProps) {
  const {
    employee,
    requestData,
    formData,
    setRequestData,
    setOpenConfirmation,
    setOpenDialog,
    setOpenAlert,
    setOtDate,
    clearFiles,
    setSelectedOtDate,
  } = useOvertimeStore();

  const onHandleBack = () => {
    setOpenConfirmation(ModalNames.Empty);
    setOpenDialog(ModalNames.OnBehalf);
    buttonClose!();
  };

  const onHandleSubmit = () => {
    setOpenConfirmation(ModalNames.Empty);
    setOpenAlert(ModalNames.OnBehalf);
    clearFiles("onBehalf");
    queryClient.invalidateQueries({ queryKey: ["overtime", "request"] });
    queryClient.invalidateQueries({ queryKey: ["overtime", "filings"] });
    queryClient.invalidateQueries({ queryKey: ["suggested_employee_ot_date"] });
    queryClient.invalidateQueries({ queryKey: ["suggested_employee_off_date"] });
    setOpenDialog(ModalNames.Empty);
    onClose();
    fileOnBehalfForm.reset();
    setOtDate({ otDate: "", shiftSchedule: "", actualIn: "", actualOut: "" });
    setRequestData(RequestDataValues);
    setSelectedOtDate(suggestedOvertimeDate["items"][0]);
  };

  const { mutate: onBehalfOvertime, isPending } = useOnBehalfRequestOT({
    formData: formData,
    onSuccess: onHandleSubmit,
  });

  return (
    <Confirmation
      opened={opened}
      onClose={onHandleBack}
      variant="warning"
      title="Submit Request?"
      isLoading={isPending}
      yes={{ onClick: onBehalfOvertime, title: "Submit" }}
      no={{ onClick: onHandleBack, title: "Back" }}>
      <Stack className="w-full h-full gap-2">
        <Details direction="row" label="Employee Name :" value={employee.name} />
        <Details
          direction="row"
          label="Overtime Date:"
          value={DateTimeUtils.getIsoDateFullWord(requestData.DateFiled!)}
        />
        <Details direction="row" label="Schedule: " value={requestData.Shift} />
        <Details
          direction="row"
          label="Actual OT In and Actual OT Out:"
          value={DateTimeUtils.twoTimeRangeFormat(
            DateTimeUtils.timeWithSeconds(requestData.Actual.TimeIn!),
            DateTimeUtils.timeWithSeconds(requestData.Actual.TimeOut!)
          )}
        />
        <Details
          direction="row"
          label="OT From and OT To:"
          value={DateTimeUtils.twoTimeRangeFormat(requestData.Requested.TimeIn!, requestData.Requested.TimeOut!)}
        />
        <Details direction="row" label="Reference No:" value={requestData.Reference} />
      </Stack>
    </Confirmation>
  );
}
