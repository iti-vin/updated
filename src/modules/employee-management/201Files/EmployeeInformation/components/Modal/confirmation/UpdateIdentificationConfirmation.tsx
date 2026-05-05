import { useFiles201Store } from "../../../store";
import { queryClient } from "@/services/client";
import Confirmation from "@shared/ui/modals/confirmation";
import Details from "@shared/ui/display/Details";
import { Stack } from "@mantine/core";
import { placeholder } from "shared/assets/data/placeholder.json";
import { ModalName } from "../../../constant";
import { useEPIdentificationMutation } from "../../../api/mutation";
import { erIdentificationFormValues, useEditERIdentificationForm } from "@shared/hooks/useForm/ERIdentification";
import { EMQueryName } from "../../../queries";

type FormProps = ReturnType<typeof useEditERIdentificationForm>;

interface Props {
  form: FormProps;
}

export function UpdateIdentificationConfirmation({ form }: Props) {
  const store = useFiles201Store();

  const handleBack = () => {
    store.setConfirmation("");
    store.setDialog(ModalName.Identification);
  };

  const handleSubmit = () => {
    store.setConfirmation("");
    store.setSuccessAlert(ModalName.Identification);
    queryClient.invalidateQueries({ queryKey: [EMQueryName.ERProfileById] });
    store.setRequestIdentificationData(erIdentificationFormValues);
    form.reset();
    store.setError("");
  };

  const { mutate: updateIdentification, isPending } = useEPIdentificationMutation({
    id: store.selectedEmployeeId!,
    formData: store.formData,
    onSuccess: handleSubmit,
  });

  const formValue = store.requestIdentificationData;

  return (
    <Confirmation
      opened={store.openConfirmation === ModalName.Identification}
      onClose={handleBack}
      isLoading={isPending}
      variant="warning"
      title="Update Information?"
      yes={{ onClick: updateIdentification, title: "Submit" }}
      no={{ onClick: handleBack, title: "Keep Editing" }}>
      <Stack className="w-full h-full p-4 gap-3">
        <Details direction="row" label={placeholder.sssNo.label} value={formValue.SSSNo} />
        <Details direction="row" label={placeholder.hdmfNo.label} value={formValue.HDMFNo} />
        <Details direction="row" label={placeholder.philHealthNo.label} value={formValue.PHICNo} />
        <Details direction="row" label={placeholder.gsisNo.label} value={formValue.GSISNo} />
        <Details direction="row" label={placeholder.driverLicense.label} value={formValue.DriversLicenseNo} />
        <Details direction="row" label={placeholder.tinNo.label} value={formValue.TINNo} />
        <Details direction="row" label={placeholder.passport.label} value={formValue.PassportNo} />
        <Details direction="row" label={placeholder.rdoNo.label} value={formValue.RDOCode} />
      </Stack>
    </Confirmation>
  );
}
