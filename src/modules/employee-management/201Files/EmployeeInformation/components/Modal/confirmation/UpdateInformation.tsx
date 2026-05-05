import { epInformationValues, useEditEPInformationForm } from "@shared/hooks/useForm/EPInformation";
import { useFiles201Store } from "../../../store";
import { AlertName } from "../alert/SuccessAlert";
import { queryClient } from "@/services/client";
import { useEPInformationMutation } from "../../../api/mutation";
import Confirmation from "@shared/ui/modals/confirmation";
import { placeholder } from "shared/assets/data/placeholder.json";
import Details from "@shared/ui/display/Details";
import { Stack } from "@mantine/core";
import { EMQueryName } from "../../../queries";

type FormProps = ReturnType<typeof useEditEPInformationForm>;

interface Props {
  form: FormProps;
}

export function UpdateInformationConfirmation({ form }: Props) {
  const store = useFiles201Store();

  const handleBack = () => {
    store.setUpdateInformation(false);
    store.setEditInformation(true);
  };

  const handleSubmit = () => {
    store.setUpdateInformation(false);
    store.setSuccessAlert(AlertName.Information);
    queryClient.invalidateQueries({ queryKey: [EMQueryName.ERProfileById] });
    store.setRequestedInformationData(epInformationValues);
    form.reset();
    store.setError("");
  };

  const { mutate: updateJobInfo, isPending } = useEPInformationMutation({
    id: store.selectedEmployeeId!,
    formData: store.formData,
    onSuccess: handleSubmit,
  });

  const data = store.requestedInformationData;

  return (
    <Confirmation
      opened={store.isOpenUpdateInformation}
      onClose={handleBack}
      isLoading={isPending}
      variant="warning"
      title="Update Information?"
      yes={{ onClick: updateJobInfo, title: "Submit" }}
      no={{ onClick: handleBack, title: "Keep Editing" }}>
      <Stack className="w-full h-full p-4 gap-3">
        <Details direction="row" label={placeholder.employeeCode.label} value={data.Code} />
        <Details direction="row" label={placeholder.accessNumber.label} value={data.AccessNo} />
        <Details direction="row" label={placeholder.reviewer.label} value={data.Reviewer.Name} />
        <Details direction="row" label={placeholder.approver.label} value={data.Approver.Name} />
        <Details direction="row" label={placeholder.scheduler.label} value={data.Scheduler.Name} />
      </Stack>
    </Confirmation>
  );
}
