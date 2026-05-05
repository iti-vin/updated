/**
 * @version    HRDotNet(v.2.0.0)
 * @author     Hersvin Fred
 */

import { Stack } from "@mantine/core";
import { queryClient } from "@/services/client";
import Details from "@shared/ui/display/Details";
import { ModalNames } from "@shared/assets/enums/Modal";
import { ModalProps } from "@shared/assets/types/Modal";
import Confirmation from "@shared/ui/modals/confirmation";
import { DateTimeUtils } from "@shared/utils/DateTimeUtils";
import { useEditRequestOTForm } from "@shared/hooks/useForm/OT";
import { useOvertimeStore } from "../../../store";
import { useEditRequestOT } from "../../../api/mutation";
import { RequestDataValues } from "../../../models/request";
import { suggestedOvertimeDate } from "../../../models/response";
import { actionBtn, title } from "@shared/assets/data/modal-name-action-label-btn.json";

type EditRequestFormValues = ReturnType<typeof useEditRequestOTForm>;

interface SummaryDetailsProps extends ModalProps {
  editForm: EditRequestFormValues;
}

export default function SummaryDetails({ opened, onClose, buttonClose, editForm }: SummaryDetailsProps) {
  const {
    requestData,
    singleItem,
    formData,
    setOpenConfirmation,
    setOpenDialog,
    setOpenAlert,
    setRequestData,
    setOtDate,
    clearFiles,
    setSelectedOtDate,
  } = useOvertimeStore();

  const onHandleSubmit = () => {
    setOpenConfirmation(ModalNames.Empty);
    setOpenAlert(ModalNames.Edit);
    const queriesToInvalidate = ["request", "filings", "details"];
    if (queriesToInvalidate) {
      queriesToInvalidate.forEach((queryKey) => {
        queryClient.invalidateQueries({ queryKey: ["overtime", queryKey] });
      });
    }
    queryClient.invalidateQueries({ queryKey: ["suggested_ot_date"] });
    queryClient.invalidateQueries({ queryKey: ["suggested_off_date"] });
    setOpenDialog(ModalNames.Empty);
    editForm.reset();
    setOtDate({ otDate: "", shiftSchedule: "", actualIn: "", actualOut: "" });
    setRequestData(RequestDataValues);
    clearFiles("edit");
    setSelectedOtDate(suggestedOvertimeDate["items"][0]);
    onClose();
  };

  const onHandleBack = () => {
    setOpenConfirmation(ModalNames.Empty);
    setOpenDialog(ModalNames.Edit);
    buttonClose!();
  };

  const { mutate: updateOvertime, isPending } = useEditRequestOT({
    id: singleItem.filing.id,
    formData: formData,
    onSuccess: onHandleSubmit,
  });

  return (
    <Confirmation
      opened={opened}
      onClose={onHandleBack}
      variant="warning"
      title={title.updateRequest}
      isLoading={isPending}
      yes={{ onClick: updateOvertime, title: actionBtn.confirm }}
      no={{ onClick: onHandleBack, title: actionBtn.keepEditing }}>
      <Stack className="w-full h-full gap-2">
        <Details
          direction="row"
          label="Overtime Date:"
          value={DateTimeUtils.getIsoDateFullWord(requestData.ShiftDate!)}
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
