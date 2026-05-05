import { useMissedLogStore } from "@/modules/menu/MissedLog/store/main";
import { queryClient } from "@/services/client";
import { Stack } from "@mantine/core";
import { ModalNames } from "@shared/assets/enums/Modal";
import { filingRequestMLValues } from "@shared/hooks/useForm/ML";
import Details from "@shared/ui/display/Details";
import Confirmation from "@shared/ui/modals/confirmation";
import { DateTimeUtils } from "@shared/utils/DateTimeUtils";
import { useEditMissedLog } from "../../../api/mutation";
import { placeholder } from "shared/assets/data/placeholder.json";
import { EditRequestProps } from "@/modules/menu/MissedLog/models";
import { actionBtn, title } from "@shared/assets/data/modal-name-action-label-btn.json";

export default function EditConfirmation({ form }: EditRequestProps) {
  const store = useMissedLogStore();

  const handleOpen = store.openConfirmation === ModalNames.Edit;

  const onHandleUpdate = () => {
    store.setIsEditSubmitted(true);
    store.setOpenConfirmation(ModalNames.Empty);
    store.setOpenAlert(ModalNames.Edit);
    queryClient.invalidateQueries({ queryKey: ["missedLog", "request"] });
    queryClient.invalidateQueries({ queryKey: ["missedLog", "filings"] });
    queryClient.invalidateQueries({ queryKey: ["missedLog", "details"] });
    store.setRequestData(filingRequestMLValues);

    form.reset();
  };

  const onHandleBack = () => {
    store.setOpenConfirmation(ModalNames.Empty);
    store.setOpenDialog(ModalNames.Edit);
    store.setOpenConfirmation(ModalNames.Empty);
    store.setOpenDialog(ModalNames.Edit);
  };

  const { mutate: updateMissedLog, isPending } = useEditMissedLog({
    id: store.viewItems.filing.id,
    formData: store.formData,
    onSuccess: onHandleUpdate,
  });

  const formData = store.requestData;

  return (
    <Confirmation
      opened={handleOpen}
      onClose={onHandleBack}
      variant="warning"
      title={title.updateRequest}
      isLoading={isPending}
      yes={{ onClick: updateMissedLog, title: actionBtn.confirm }}
      no={{ onClick: onHandleBack, title: actionBtn.keepEditing }}>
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
