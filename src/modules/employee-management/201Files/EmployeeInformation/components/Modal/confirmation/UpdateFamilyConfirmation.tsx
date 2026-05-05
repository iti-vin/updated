import { useFiles201Store } from "../../../store";
import { queryClient } from "@/services/client";
import Confirmation from "@shared/ui/modals/confirmation";
import Details from "@shared/ui/display/Details";
import { Stack } from "@mantine/core";
import { placeholder } from "shared/assets/data/placeholder.json";
import { ModalName } from "../../../constant";
import { erFamilyFormValue, useEditERFamilyForm } from "@shared/hooks/useForm/ERFamily";
import { useEPFamilyMutation } from "../../../api/mutation";
import { toTitleCase } from "@shared/utils/sharedUtils";
import { DateTimeUtils } from "@shared/utils/DateTimeUtils";
import { EMQueryName } from "../../../queries";

type FormProps = ReturnType<typeof useEditERFamilyForm>;

interface Props {
  form: FormProps;
}

export function UpdateFamilyConfirmation({ form }: Props) {
  const store = useFiles201Store();

  const handleBack = () => {
    store.setConfirmation("");
    store.setDialog(ModalName.Family);
  };

  const handleSubmit = () => {
    store.setConfirmation("");
    store.setSuccessAlert(ModalName.Family);
    queryClient.invalidateQueries({ queryKey: [EMQueryName.ERProfileById] });
    store.setRequestFamilyData(erFamilyFormValue);
    form.reset();
    store.setError("");
  };

  const { mutate: updateIdentification, isPending } = useEPFamilyMutation({
    id: store.selectedEmployeeId!,
    formData: store.formData,
    onSuccess: handleSubmit,
  });

  const formValue = store.requestFamilyData;

  return (
    <Confirmation
      opened={store.openConfirmation === ModalName.Family}
      onClose={handleBack}
      isLoading={isPending}
      variant="warning"
      title="Update Information?"
      yes={{ onClick: updateIdentification, title: "Submit" }}
      no={{ onClick: handleBack, title: "Keep Editing" }}>
      <Stack className="w-full h-full p-4 gap-3">
        <Details direction="row" label={placeholder.spouseName.label} value={toTitleCase(formValue.Spouse.Name)} />
        <Details
          direction="row"
          label={placeholder.spouseBirthdate.label}
          value={DateTimeUtils.getIsoDateFullWord(formValue.Spouse.BirthDate)}
        />
        <Details
          direction="row"
          label={placeholder.spouseOccupation.label}
          value={toTitleCase(formValue.Spouse.Occupation)}
        />
        <Details
          direction="row"
          label={placeholder.spouseEmployer.label}
          value={toTitleCase(formValue.Spouse.Employer)}
        />
        <Details direction="row" label={placeholder.fatherName.label} value={toTitleCase(formValue.Father.Name)} />
        <Details
          direction="row"
          label={placeholder.fatherBirthdate.label}
          value={DateTimeUtils.getIsoDateFullWord(formValue.Father.BirthDate)}
        />
        <Details
          direction="row"
          label={placeholder.fatherOccupation.label}
          value={toTitleCase(formValue.Father.Occupation)}
        />
        <Details direction="row" label={placeholder.motherName.label} value={toTitleCase(formValue.Mother.Name)} />
        <Details
          direction="row"
          label={placeholder.motherBirthdate.label}
          value={DateTimeUtils.getIsoDateFullWord(formValue.Mother.BirthDate)}
        />
        <Details
          direction="row"
          label={placeholder.motherOccupation.label}
          value={toTitleCase(formValue.Mother.Occupation)}
        />
      </Stack>
    </Confirmation>
  );
}
