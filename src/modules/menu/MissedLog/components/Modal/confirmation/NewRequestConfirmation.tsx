/**
 * @version    HRDotNet(v.2.0.0)
 * @author     Hersvin Fred De La Cruz Labastida
 */

import Confirmation from "@shared/ui/modals/confirmation";
import { Stack } from "@mantine/core";
import { useMissedLogStore } from "@/modules/menu/MissedLog/store/main";
import { queryClient } from "@/services/client";
import { filingRequestMLValues } from "@shared/hooks/useForm/ML";
import { useGlobalStore } from "@shared/store";
import Details from "@shared/ui/display/Details";
import { DateTimeUtils } from "@shared/utils/DateTimeUtils";
import { ModalNames } from "@shared/assets/enums/Modal";
import { useCreateMissedLog } from "../../../api/mutation";
import { placeholder } from "shared/assets/data/placeholder.json";
import { FileName } from "../../../constant";
import { NewRequestProps } from "../../../models/form.types";
import { actionBtn, title } from "@shared/assets/data/modal-name-action-label-btn.json";

export default function NewRequestConfirmation({ form }: NewRequestProps) {
  const store = useMissedLogStore();

  const handleOpen = store.openConfirmation === ModalNames.New;

  const handleClose = () => {
    store.setOpenConfirmation(ModalNames.Empty);
    store.setOpenDialog(ModalNames.New);
  };

  const { setTwoDate } = useGlobalStore();
  const onHandleSubmit = () => {
    store.setOpenConfirmation(ModalNames.Empty);
    store.setOpenAlert(ModalNames.New);
    store.setOpenDialog(ModalNames.Empty);

    queryClient.invalidateQueries({ queryKey: ["missedLog", "request"] });
    queryClient.invalidateQueries({ queryKey: ["missedLog", "filings"] });
    form.reset();

    store.setRequestData(filingRequestMLValues);
    setTwoDate([null, null]);

    store.clearFiles(FileName.New);
  };

  const onHandleBack = () => {
    store.setOpenConfirmation(ModalNames.Empty);
    store.setOpenDialog(ModalNames.New);
  };

  const { mutate: createMissedLog, isPending } = useCreateMissedLog({
    onSuccess: onHandleSubmit,
    formData: store.formData,
  });

  const formData = store.requestData;

  return (
    <Confirmation
      opened={handleOpen}
      onClose={handleClose}
      variant="warning"
      title={title.submitRequest}
      isLoading={isPending}
      yes={{ onClick: () => createMissedLog(), title: actionBtn.confirm }}
      no={{ onClick: () => onHandleBack(), title: actionBtn.back }}>
      <Stack className="w-full h-full gap-3">
        <Details
          direction="row"
          label={placeholder.missedLogDate.label}
          value={DateTimeUtils.getIsoDateWord(formData.DateFiled!)}
        />
        <Details direction="row" label={placeholder.logType.label} value={formData.LogType.Name!} />
        <Details
          direction="row"
          label={placeholder.logTime.label}
          value={DateTimeUtils.timeSecondsToUnits(formData.TimeInOut)}
        />
        <Details direction="row" label={placeholder.referenceNo.label} value={formData.ReferenceNo} />
      </Stack>
    </Confirmation>
  );
}
