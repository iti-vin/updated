import Confirmation from "@shared/ui/modals/confirmation";
import { useProfileStore } from "../../../store";
import { Stack } from "@mantine/core";
import Details from "@shared/ui/display/Details";
import labelData from "shared/assets/data/placeholder.json";
import { usePersonalInfoMutation } from "../../../api/mutation";
import { queryClient } from "@/services/client";
import { profileFormValues, useEditPersonalInfoForm } from "@shared/hooks/useForm/Profile";
import { AlertName } from "../alert/SuccessAlert";

type NewRequestFormValues = ReturnType<typeof useEditPersonalInfoForm>;

interface Props {
  editPersonalInfoForm: NewRequestFormValues;
}

export function UpdatePersonalInfoConfirmation({ editPersonalInfoForm }: Props) {
  const { ...props } = useProfileStore();

  const handleClose = () => props.setUpdatePersonalInfo(false);

  const label = labelData.placeholder;

  const handleBack = () => {
    props.setUpdatePersonalInfo(false);
    props.setEditPersonalInfo(true);
  };

  const handleSubmit = () => {
    props.setUpdatePersonalInfo(false);
    props.setSuccessAlert(AlertName.Personalnfo);
    queryClient.invalidateQueries({ queryKey: ["profile"] });
    props.setRequestedPersonalData(profileFormValues);
    editPersonalInfoForm.reset();
  };

  const { mutate: updatePersonalInfo, isPending } = usePersonalInfoMutation({
    onSuccess: handleSubmit,
    formData: props.formData,
  });

  return (
    <Confirmation
      opened={props.isOpenUpdatePersonalInfo}
      onClose={handleClose}
      variant="warning"
      title="Update Information?"
      isLoading={isPending}
      yes={{
        onClick: () => updatePersonalInfo(),
        title: "Update",
      }}
      no={{
        onClick: handleBack,
        title: "Back",
      }}>
      <Stack className="w-full h-full p-4 gap-3">
        <Details direction="row" label={label.nationality.label} value={props.requestedPersonalData.Nationality.Name} />
        <Details direction="row" label={label.citizenship.label} value={props.requestedPersonalData.Citizenship.Name} />
        <Details direction="row" label={label.placeOfBirth.label} value={props.requestedPersonalData.BirthPlace} />
        <Details direction="row" label={label.bloodType.label} value={props.requestedPersonalData.BloodType.Name} />
        <Details direction="row" label={label.civilStatus.label} value={props.requestedPersonalData.CivilStatus.Name} />
      </Stack>
    </Confirmation>
  );
}
