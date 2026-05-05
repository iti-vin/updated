import { Stack } from "@mantine/core";
import Details from "@shared/ui/display/Details";
import Confirmation from "@shared/ui/modals/confirmation";
import useLeaveStore from "../../../store/LeaveStore";
import { DateTimeUtils } from "@shared/utils/DateTimeUtils";
import { useOnBehalfLeaveForm } from "@shared/hooks/useForm/LV";
import { queryClient } from "@/services/client";
import { ModalNames } from "@shared/assets/enums/Modal";
import { useEmployeeListStore } from "@shared/modules/store/EmployeeListStore";
import { EmployeeValues } from "@shared/api/lookups/employee";
import { useOnBehalfRequestLeave } from "../../../hooks/useMutation";
import { ApplicationModalProps } from "@shared/assets/types/Modal";
import { toTitleCase } from "@shared/utils/sharedUtils";
import { RequestDataValues } from "../../../models/request";
import { DashboardQueryKey } from "@/modules/main/Dashboard/hooks/query";

type OnBehalfValues = ReturnType<typeof useOnBehalfLeaveForm>;
type RequiredModalProps = Required<
  Pick<ApplicationModalProps<{ onBehalfForm: OnBehalfValues }>, "opened" | "onBehalfForm">
>;

export default function SummaryOnBehalf({ opened, onBehalfForm }: RequiredModalProps) {
  const {
    requestData,
    formData,
    setLeaveParameter,
    setTwoDate,
    setOpenDialog,
    setOpenAlert,
    setOpenConfirmation,
    setRequestData,
    clearFiles,
  } = useLeaveStore();
  const { employee, setSelectedRecords } = useEmployeeListStore();

  const { mutate: onBehalfLeave, isPending } = useOnBehalfRequestLeave({
    formData: formData,
    onSuccess: () => onHandleSubmit(),
  });

  const onHandleSubmit = () => {
    queryClient.invalidateQueries({ queryKey: ["leave", "filings"] });
    queryClient.invalidateQueries({ queryKey: ["leave", "request"] });
    queryClient.invalidateQueries({ queryKey: ["leave", "approval"] });
    queryClient.invalidateQueries({ queryKey: ["leaveBalances_hr"] });
    queryClient.invalidateQueries({ queryKey: [DashboardQueryKey.LeaveBalance] });
    setOpenConfirmation(ModalNames.Empty);
    setOpenAlert(ModalNames.OnBehalf);
    setTwoDate([null, null]);
    setLeaveParameter({ name: "", id: 0, code: "" });
    onBehalfForm.reset();
    setRequestData(RequestDataValues);
    setSelectedRecords([EmployeeValues]);
    clearFiles("onBehalf");
  };

  const onHandleBack = () => {
    setOpenConfirmation(ModalNames.Empty);
    setOpenDialog(ModalNames.OnBehalf);
  };

  return (
    <Confirmation
      opened={opened}
      onClose={onHandleBack}
      variant="warning"
      title="Submit Request?"
      isLoading={isPending}
      yes={{ onClick: () => onBehalfLeave(), title: "Submit" }}
      no={{ onClick: () => onHandleBack(), title: "Back" }}>
      <Stack className="w-full h-full gap-2">
        <Details direction="row" label="Employee Name:" value={employee.name} />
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
