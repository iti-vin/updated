import { Stack } from "@mantine/core";
import Details from "@shared/ui/display/Details";
import Confirmation from "@shared/ui/modals/confirmation";
import { DateTimeUtils } from "@shared/utils/DateTimeUtils";
import { useNewRequestLeaveForm } from "@shared/hooks/useForm/LV";
import { queryClient } from "@/services/client";
import { ModalNames } from "@shared/assets/enums/Modal";
import { ApplicationModalProps } from "@shared/assets/types/Modal";
import { toTitleCase } from "@shared/utils/sharedUtils";
import { RequestDataValues } from "@/modules/menu/Leave/models/request";
import useLeaveStore from "@/modules/menu/Leave/store/LeaveStore";
import { useDashboardStore } from "../../../store";
import { useCreateLeaveMutation } from "../../../services/mutation";
import { DashboardQueryKey } from "../../../hooks/query";

type NewFormValues = ReturnType<typeof useNewRequestLeaveForm>;
type RequiredModalProps = Required<Pick<ApplicationModalProps<{ newForm: NewFormValues }>, "opened" | "newForm">>;

export default function SummaryLeaveConfirmation({ newForm, opened }: RequiredModalProps) {
  const store = useDashboardStore();

  const { requestData, setRequestData, setTwoDate, setLeaveParameter, formData, setFiles } = useLeaveStore();

  const onHandleBack = () => {
    store.setOpenConfirmation(ModalNames.Empty);
    store.setOpenDialog(ModalNames.NewLeave);
  };

  const triggerSuccess = () => {
    queryClient.invalidateQueries({ queryKey: ["leave", "request"] });
    queryClient.invalidateQueries({ queryKey: ["leaveBalances"] });
    queryClient.invalidateQueries({ queryKey: [DashboardQueryKey.LeaveBalance] });
    store.setOpenConfirmation(ModalNames.Empty);
    store.setOpenAlert(ModalNames.NewLeave);
    setRequestData(RequestDataValues);
    setTwoDate([null, null]);
    setLeaveParameter({ name: "", id: 0, code: "" });
    setFiles("new", []);
    store.setError("");
    newForm.reset();
  };

  const { mutate: createLeave, isPending } = useCreateLeaveMutation({
    formData: formData,
    onSuccess: triggerSuccess,
  });

  return (
    <Confirmation
      opened={opened}
      onClose={onHandleBack}
      variant="warning"
      title="Submit Request?"
      isLoading={isPending}
      yes={{ onClick: () => createLeave(), title: "Submit" }}
      no={{ onClick: () => onHandleBack(), title: "Back" }}>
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
