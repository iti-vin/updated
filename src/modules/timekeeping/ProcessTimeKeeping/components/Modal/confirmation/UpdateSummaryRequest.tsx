import Confirmation from "@shared/ui/modals/confirmation";
import { queryClient } from "@/services/client";
import Details from "@shared/ui/display/Details";
import { ModalNames } from "@shared/assets/enums/Modal";
import { useCancelRecordProcessTk, useUpdateRecordProcessTk, useVerifyRecordProcessTk } from "../../../api/mutation";
import { NewRecordProcessTkValues, useUpdateVerifyRecordProcessTkForm } from "@shared/hooks/useForm/ProcessTk";
import { useProcessTkStore } from "../../../store";
import { Stack } from "@mantine/core";
import { QueryKeys } from "../../../api/query";
import { useCompanyByIdQuery } from "@shared/api/lookups/company";

export enum ActionType {
  Update = "update",
  Verify = "verify",
  Cancel = "cancel",
}
interface Props {
  newForm: ReturnType<typeof useUpdateVerifyRecordProcessTkForm>;
  opened: boolean;
  actionType: ActionType;
}

export function UpdateSummaryRequest({ opened, newForm, actionType }: Props) {
  const { viewItems, setOpenConfirmation, setOpenDialog, setRequestData, formData, requestData } = useProcessTkStore();

  const queryKeyGlobal = [QueryKeys.ProcessTk];
  const queryKeyAction = [QueryKeys.ProcessTk, actionType];

  const onHandleSuccess = () => {
    setOpenConfirmation(ModalNames.UpdateSuccess);
    setOpenDialog(ModalNames.Empty);

    queryClient.invalidateQueries({ queryKey: queryKeyGlobal, exact: false });
    queryClient.invalidateQueries({ queryKey: queryKeyAction });
    newForm.reset();
    setRequestData(NewRecordProcessTkValues);
  };

  const onHandleBack = () => {
    setOpenConfirmation(ModalNames.Empty);
    setOpenDialog(ModalNames.View);
  };

  const { mutate: executeAction, isPending } =
    actionType === ActionType.Update
      ? useUpdateRecordProcessTk({ onSuccess: onHandleSuccess, formData, id: viewItems.id })
      : actionType === ActionType.Verify
      ? useVerifyRecordProcessTk({ onSuccess: onHandleSuccess, formData, id: viewItems.id })
      : useCancelRecordProcessTk({ onSuccess: onHandleSuccess, formData, id: viewItems.id });

  const { data: company } = useCompanyByIdQuery(viewItems.companyId || requestData.companyId);

  const buttonLabel =
    actionType === ActionType.Update ? "Update" : actionType === ActionType.Verify ? "Verify" : "Cancel";

  return (
    <Confirmation
      opened={opened}
      onClose={onHandleBack}
      variant={actionType === ActionType.Cancel ? "warning" : "success"}
      title={`${buttonLabel} TimeKeeping?`}
      isLoading={isPending}
      no={{ onClick: onHandleBack, title: "Back" }}
      yes={{ onClick: () => executeAction(), title: buttonLabel }}>
      <Stack className="w-full h-full p-4">
        <Details direction="row" label="Company" value={company?.name.businessName} />
        <Details
          direction="row"
          label="Payroll Group"
          value={requestData.payrollGroup.name || viewItems.payrollGroup.name}
        />
        <Details
          direction="row"
          label="Cutoff Period Name"
          value={requestData.cutOff.period.name || viewItems.cutOff.period.name}
        />
        <Details direction="row" label="Coverage Date" value={requestData.cutOff.name || viewItems.cutOff.name} />
        <Details
          direction="row"
          label="Payment Frequency"
          value={requestData.cutOff.paymentFrequency.name || viewItems.cutOff.paymentFrequency.name}
        />
      </Stack>
    </Confirmation>
  );
}
