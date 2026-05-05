/**
 * @version    HRDotNet(v.2.0.0)
 * @author     Hersvin Fred De La Cruz Labastida
 */

import Confirmation from "@shared/ui/modals/confirmation";
import { ModalProps } from "@mantine/core";
import { ModalNames } from "@shared/assets/enums/Modal";
import { useThirteenMonthStore } from "../../../store/store";
import Details from "@shared/ui/display/Details";
import { DateTimeUtils } from "@shared/utils/DateTimeUtils";

interface ICancelRecord extends ModalProps {
  opened: boolean;
}

export default function SummaryCancel({ opened, onClose }: ICancelRecord) {
  const { setOpenConfirmation, setOpenDialog, thirteenMonthData, setOpenAlert } = useThirteenMonthStore();

  const onHandleCancelRecord = () => {
    setOpenConfirmation(ModalNames.Empty);
    setOpenAlert(ModalNames.CancelSuccess);
  };
  const onHandleBack = () => {
    setOpenConfirmation(ModalNames.Empty);
    setOpenDialog(ModalNames.View);
    onClose();
  };

  return (
    <Confirmation
      opened={opened}
      onClose={() => setOpenConfirmation(ModalNames.Empty)}
      variant="warning"
      title="Cancel Record?"
      yes={{ onClick: onHandleCancelRecord, title: "Cancel Record" }}
      no={{ onClick: onHandleBack, title: "Back" }}>
      <Details direction="row" label="Payroll Group:" value={thirteenMonthData.group} />
      <Details
        direction="row"
        label="From:"
        value={DateTimeUtils.getIsoDateWord(thirteenMonthData.coverageDate.DateFrom)}
      />
      <Details
        direction="row"
        label="To:"
        value={DateTimeUtils.getIsoDateWord(thirteenMonthData.coverageDate.DateTo)}
      />
      <Details
        direction="row"
        label="Release Date:"
        value={thirteenMonthData.releaseDate ? DateTimeUtils.getIsoDateWord(thirteenMonthData.releaseDate) : "-"}
      />
    </Confirmation>
  );
}
