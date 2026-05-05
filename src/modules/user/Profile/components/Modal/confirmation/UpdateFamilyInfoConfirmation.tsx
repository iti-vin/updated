import Confirmation from "@shared/ui/modals/confirmation";
import { useProfileStore } from "../../../store";
import { Stack } from "@mantine/core";
import Details from "@shared/ui/display/Details";
import labelData from "shared/assets/data/placeholder.json";
import { queryClient } from "@/services/client";
import { AlertName } from "../alert/SuccessAlert";
import { profileFamilyValues, useEditFamilyForm } from "@shared/hooks/useForm/ProfleFamilyInfo";
import { useFamilyMutation } from "../../../api/mutation";
import { DateTimeUtils } from "@shared/utils/DateTimeUtils";

type FormProps = ReturnType<typeof useEditFamilyForm>;
interface Props {
  editFamilyInfoForm: FormProps;
}
export function UpdateFamilyInfoConfirmation({ editFamilyInfoForm }: Props) {
  const { ...props } = useProfileStore();

  const handleClose = () => props.setUpdateFamilyInfo(false);

  const label = labelData.placeholder;

  const handleBack = () => {
    props.setUpdateFamilyInfo(false);
    props.setEditFamilyInfo(true);
  };

  const handleSubmit = () => {
    props.setUpdateFamilyInfo(false);
    props.setSuccessAlert(AlertName.FamilyInfo);
    queryClient.invalidateQueries({ queryKey: ["profile"] });
    props.setRequestedFamilyInfoData(profileFamilyValues);
    editFamilyInfoForm.reset();
  };

  const { mutate: updateFamilyInfo, isPending } = useFamilyMutation({
    onSuccess: handleSubmit,
    formData: props.formData,
  });

  if (!props.requestedFamilyInfoData) return undefined;

  return (
    <Confirmation
      opened={props.isOpenUpdateFamilyInfo}
      onClose={handleClose}
      variant="warning"
      title="Update Information?"
      isLoading={isPending}
      yes={{
        onClick: () => updateFamilyInfo(),
        title: "Update",
      }}
      no={{
        onClick: handleBack,
        title: "Back",
      }}>
      <Stack className="w-full h-full p-4 gap-3">
        <Details direction="row" label={label.spouseName.label} value={props.requestedFamilyInfoData.Spouse.Name} />
        <Details
          direction="row"
          label={label.spouseBirthdate.label}
          value={DateTimeUtils.getIsoDateFullWord(props.requestedFamilyInfoData.Spouse.BirthDate)}
        />
        <Details
          direction="row"
          label={label.spouseOccupation.label}
          value={props.requestedFamilyInfoData.Spouse.Occupation}
        />
        <Details
          direction="row"
          label={label.spouseEmployer.label}
          value={props.requestedFamilyInfoData.Spouse.Employer}
        />
        <Details direction="row" label={label.fatherName.label} value={props.requestedFamilyInfoData.Father.Name} />
        <Details
          direction="row"
          label={label.fatherBirthdate.label}
          value={DateTimeUtils.getIsoDateFullWord(props.requestedFamilyInfoData.Father.BirthDate)}
        />
        <Details
          direction="row"
          label={label.fatherOccupation.label}
          value={props.requestedFamilyInfoData.Father.Occupation}
        />
        <Details
          direction="row"
          label={label.fatherEmployer.label}
          value={props.requestedFamilyInfoData.Father.Employer}
        />
        <Details direction="row" label={label.motherName.label} value={props.requestedFamilyInfoData.Mother.Name} />
        <Details
          direction="row"
          label={label.motherBirthdate.label}
          value={DateTimeUtils.getIsoDateFullWord(props.requestedFamilyInfoData.Mother.BirthDate)}
        />
        <Details
          direction="row"
          label={label.motherOccupation.label}
          value={props.requestedFamilyInfoData.Mother.Occupation}
        />
        <Details
          direction="row"
          label={label.motherEmployer.label}
          value={props.requestedFamilyInfoData.Mother.Employer}
        />
      </Stack>
    </Confirmation>
  );
}
