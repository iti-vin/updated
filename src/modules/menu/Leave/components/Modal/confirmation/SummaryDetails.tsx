import { Stack } from "@mantine/core";
import Details from "@shared/ui/display/Details";
import Confirmation from "@shared/ui/modals/confirmation";
import useLeaveStore from "../../../store/LeaveStore";
import { DateTimeUtils } from "@shared/utils/DateTimeUtils";
import { useEditRequestLeaveForm } from "@shared/hooks/useForm/LV";
import { queryClient } from "@/services/client";
import { ModalNames } from "@shared/assets/enums/Modal";
import { useEditRequestLeave } from "../../../hooks/useMutation";
import { ApplicationModalProps } from "@shared/assets/types/Modal";
import { toTitleCase } from "@shared/utils/sharedUtils";
import { RequestDataValues } from "../../../models/request";
import { DashboardQueryKey } from "@/modules/main/Dashboard/hooks/query";
import { actionBtn, title } from "@shared/assets/data/modal-name-action-label-btn.json";

type EditFormValues = ReturnType<typeof useEditRequestLeaveForm>;

type RequiredModalProps = Required<Pick<ApplicationModalProps<{ editForm: EditFormValues }>, "opened" | "editForm">>;

export default function SummaryRequest({ opened, editForm }: RequiredModalProps) {
  const {
    requestData,
    viewItems,
    formData,
    setRequestData,
    setOpenDialog,
    setOpenAlert,
    setOpenConfirmation,
    clearFiles,
    setTriggerRender,
  } = useLeaveStore();

  const { mutate: updateLeave, isPending } = useEditRequestLeave({
    id: viewItems.filing.id,
    formData: formData,
    onSuccess: () => onHandleSubmit(),
  });

  const onHandleSubmit = () => {
    queryClient.invalidateQueries({ queryKey: ["leave", "request"] });
    queryClient.invalidateQueries({ queryKey: ["leave", "details"] });
    queryClient.invalidateQueries({ queryKey: [DashboardQueryKey.LeaveBalance] });
    setOpenConfirmation(ModalNames.Empty);
    setOpenAlert(ModalNames.Edit);
    setRequestData(RequestDataValues);
    setTriggerRender(false);
    editForm.reset();
    clearFiles("edit");
  };

  const onHandleBack = () => {
    setOpenConfirmation(ModalNames.Empty);
    setOpenDialog(ModalNames.Edit);
  };

  return (
    <Confirmation
      opened={opened}
      onClose={onHandleBack}
      variant="warning"
      title={title.updateRequest}
      isLoading={isPending}
      yes={{ onClick: () => updateLeave(), title: actionBtn.confirm }}
      no={{ onClick: () => onHandleBack(), title: actionBtn.keepEditing }}>
      <Stack className="w-full h-full gap-2">
        <Details direction="row" label="Leave Type:" value={toTitleCase(requestData.LeaveParameter.Name)} />
        <Details direction="row" label="Leave Option:" value={requestData.LeaveOption.Name} />
        <Details
          direction="row"
          label="Leave Period:"
          value={DateTimeUtils.toDateRange(requestData.DateFiled.DateFrom, requestData.DateFiled.DateTo)}
        />
        <Details direction="row" label="Duration (Days): " value={requestData.Duration} />
        <Details direction="row" label="Reference No: " value={requestData.ReferenceNo} />
      </Stack>
    </Confirmation>
  );
}
