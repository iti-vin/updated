import { ModalBaseOverlayProps, Stack } from "@mantine/core";
import Details from "@shared/ui/display/Details";
import { ModalNames } from "@shared/assets/enums/Modal";
import Confirmation from "@shared/ui/modals/confirmation";
import { DateTimeUtils } from "@shared/utils/DateTimeUtils";
import { ctoRequestValues, useNewRequestCTOForm } from "@shared/hooks/useForm/CTO";
import { queryClient } from "@/services/client";
import { useCreateCTOMutation } from "../../../services/mutation";
import { useCTOStore } from "@/modules/menu/CompensatoryTimeOff/store";
import { useDashboardStore } from "../../../store";
import { DashboardQueryKey } from "../../../hooks/query";

type NewRequestFormValues = ReturnType<typeof useNewRequestCTOForm>;
interface RestDayProps {
  opened: boolean;
  overlayProps?: ModalBaseOverlayProps;
  newForm: NewRequestFormValues;
}

export default function CtoSummaryRequest({ opened, newForm }: RestDayProps) {
  const { requestData, formData, setRequestData, setTwoDate, setFiles } = useCTOStore();

  const store = useDashboardStore();

  const onHandleBack = () => {
    store.setOpenConfirmation(ModalNames.Empty);
    store.setOpenDialog(ModalNames.NewCTO);
  };

  const triggerSuccess = () => {
    queryClient.invalidateQueries({ queryKey: ["cto", "request"] });
    queryClient.invalidateQueries({ queryKey: ["all_cto_credits"] });
    queryClient.invalidateQueries({ queryKey: [DashboardQueryKey.LeaveBalance] });
    store.setOpenConfirmation(ModalNames.Empty);
    store.setOpenAlert(ModalNames.NewCTO);
    setRequestData(ctoRequestValues);
    setTwoDate([null, null]);
    setFiles("new", []);
    store.setError("");
    newForm.reset();
  };

  const { mutate: createCTO, isPending } = useCreateCTOMutation({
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
      children={
        <Stack className="w-full h-full p-4 gap-2">
          <Details
            direction="row"
            label="Leave Period:"
            value={DateTimeUtils.toDateRange(requestData.DateFiled.DateFrom!, requestData.DateFiled.DateTo!)}
          />
          <Details direction="row" label="Leave Option:" value={requestData.LeaveOption.Name} />
          <Details direction="row" label="Reference No:" value={requestData.ReferenceNo} />
        </Stack>
      }
      yes={{ onClick: () => createCTO(), title: "Submit" }}
      no={{ onClick: () => onHandleBack(), title: "Back" }}
    />
  );
}
