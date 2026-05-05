import { erJobInfoFormValues, useEditERJobInfoForm } from "@shared/hooks/useForm/ERJobInfo";
import { useFiles201Store } from "../../../store";
import { AlertName } from "../alert/SuccessAlert";
import { queryClient } from "@/services/client";
import { useERJobInfoMutation } from "../../../api/mutation";
import Confirmation from "@shared/ui/modals/confirmation";
import Details from "@shared/ui/display/Details";
import { Stack } from "@mantine/core";
import fieldData from "shared/assets/data/placeholder.json";
import { toTitleCase } from "@shared/utils/sharedUtils";
import { EMQueryName } from "../../../queries";

type FormProps = ReturnType<typeof useEditERJobInfoForm>;

interface Props {
  form: FormProps;
}

export function UpdateJobInfoConfirmation({ form }: Props) {
  const { ...store } = useFiles201Store();

  const handleBack = () => {
    store.setUpdateJobInfo(false);
    store.setEditJobInfo(true);
  };

  const handleSubmit = () => {
    store.setUpdateJobInfo(false);
    store.setSuccessAlert(AlertName.JobInfo);
    queryClient.invalidateQueries({ queryKey: [EMQueryName.ERProfileById] });
    store.setRequestedJobInfoData(erJobInfoFormValues);
    form.reset();
    store.setError("");
  };

  const { mutate: updateJobInfo, isPending } = useERJobInfoMutation({
    id: store.selectedEmployeeId!,
    formData: store.formData,
    onSuccess: handleSubmit,
  });

  const field = fieldData.placeholder;

  const requestedData = store.requestedJobInfoData;

  return (
    <Confirmation
      opened={store.isOpenUpdateJobInfo}
      onClose={handleBack}
      isLoading={isPending}
      variant="warning"
      title="Update Information?"
      yes={{ onClick: updateJobInfo, title: "Submit" }}
      no={{ onClick: handleBack, title: "Keep Editing" }}>
      <Stack className="w-full h-full p-4 gap-3">
        <Details
          direction="row"
          label={field.payrollGroup.label}
          value={toTitleCase(requestedData.PayrollGroup.Name)}
        />
        <Details direction="row" label={field.unionMember.label} value={toTitleCase(requestedData.UnionMember.Name)} />
        <Details
          direction="row"
          label={field.requiredToLog.label}
          value={requestedData.IsNotRequiredToLog === "true" ? "Yes" : "No"}
        />
      </Stack>
    </Confirmation>
  );
}
