import { Stack } from "@mantine/core";
import Details from "@shared/ui/display/Details";
import Confirmation from "@shared/ui/modals/confirmation";
import useLeaveStore from "../../../store/LeaveStore";
import { DateTimeUtils } from "@shared/utils/DateTimeUtils";
import { useNewRequestLeaveForm } from "@shared/hooks/useForm/LV";
import { queryClient } from "@/services/client";
import { ModalNames } from "@shared/assets/enums/Modal";
import { useCreateRequestLeave } from "../../../hooks/useMutation";
import { ApplicationModalProps } from "@shared/assets/types/Modal";
import { RequestDataValues } from "../../../models/request";
import { toTitleCase } from "@shared/utils/sharedUtils";
import { DashboardQueryKey } from "@/modules/main/Dashboard/hooks/query";
import { actionBtn, title } from "@shared/assets/data/modal-name-action-label-btn.json";

type NewFormValues = ReturnType<typeof useNewRequestLeaveForm>;
type RequiredModalProps = Required<Pick<ApplicationModalProps<{ newForm: NewFormValues }>, "opened" | "newForm">>;

export default function SummaryRequest({ opened, newForm }: RequiredModalProps) {
  const {
    requestData,
    setLeaveParameter,
    formData,
    setTwoDate,
    setOpenDialog,
    setOpenAlert,
    setRequestData,
    setOpenConfirmation,
    clearFiles,
  } = useLeaveStore();

  const onHandleBack = () => {
    setOpenConfirmation(ModalNames.Empty);
    setOpenDialog(ModalNames.New);
  };

  const triggerSuccess = () => {
    queryClient.invalidateQueries({ queryKey: ["leave", "request"] });
    queryClient.invalidateQueries({ queryKey: ["leave", "filings"] });
    queryClient.invalidateQueries({ queryKey: ["leave", "reviewal"] });
    queryClient.invalidateQueries({ queryKey: ["leaveBalances"] });
    queryClient.invalidateQueries({ queryKey: [DashboardQueryKey.LeaveBalance] });
    setOpenConfirmation(ModalNames.Empty);
    setOpenAlert(ModalNames.New);
    setRequestData(RequestDataValues);
    setTwoDate([null, null]);
    setLeaveParameter({ name: "", id: 0, code: "" });
    newForm.reset();
    clearFiles("new");
  };

  const { mutate: createLeave, isPending } = useCreateRequestLeave({
    formData: formData,
    onSuccess: triggerSuccess,
  });

  return (
    <Confirmation
      opened={opened}
      onClose={onHandleBack}
      variant="warning"
      title={title.submitRequest}
      isLoading={isPending}
      yes={{ onClick: () => createLeave(), title: actionBtn.confirm }}
      no={{ onClick: () => onHandleBack(), title: actionBtn.back }}>
      <Stack className="w-full h-full p-4">
        <Details direction="row" label="Leave Type:" value={toTitleCase(requestData.LeaveParameter.Name)} />
        <Details direction="row" label="Leave Option:" value={requestData.LeaveOption.Name} />
        <Details
          direction="row"
          label="Leave Period:"
          value={DateTimeUtils.toDateRange(requestData.DateFiled.DateFrom, requestData.DateFiled.DateTo)}
        />
        <Details direction="row" label="Duration: " value={requestData.Duration} />
        <Details direction="row" label="Reference No: " value={requestData.ReferenceNo} />
      </Stack>
    </Confirmation>
  );
}
