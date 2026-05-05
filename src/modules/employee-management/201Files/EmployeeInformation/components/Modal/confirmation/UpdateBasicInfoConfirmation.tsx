import { useFiles201Store } from "../../../store";
import { queryClient } from "@/services/client";
import Confirmation from "@shared/ui/modals/confirmation";
import Details from "@shared/ui/display/Details";
import { Stack } from "@mantine/core";
import { placeholder } from "shared/assets/data/placeholder.json";
import { toTitleCase } from "@shared/utils/sharedUtils";
import { erBasicInformationFormValues, useEditERBasicInfoForm } from "@shared/hooks/useForm/ERBasicInformation";
import { useEPBasicInfoMutation } from "../../../api/mutation";
import { DateTimeUtils } from "@shared/utils/DateTimeUtils";
import { ModalName } from "../../../constant";
import { EMQueryName } from "../../../queries";

type FormProps = ReturnType<typeof useEditERBasicInfoForm>;

interface Props {
  form: FormProps;
}

export function UpdateBasicInfoConfirmation({ form }: Props) {
  const store = useFiles201Store();

  const handleBack = () => {
    store.setConfirmation("");
    store.setDialog(ModalName.BasicInformation);
  };

  const handleSubmit = () => {
    store.setConfirmation("");
    store.setSuccessAlert(ModalName.BasicInformation);
    queryClient.invalidateQueries({ queryKey: [EMQueryName.ERProfileById] });
    store.setRequestBasicInformationData(erBasicInformationFormValues);
    form.reset();
    store.setError("");
  };

  const { mutate: updateBasicInfo, isPending } = useEPBasicInfoMutation({
    id: store.selectedEmployeeId!,
    formData: store.formData,
    onSuccess: handleSubmit,
  });

  const requestedData = store.requestBasicInformationData;

  return (
    <Confirmation
      opened={store.openConfirmation === ModalName.BasicInformation}
      onClose={handleBack}
      isLoading={isPending}
      variant="warning"
      title="Update Information?"
      yes={{ onClick: updateBasicInfo, title: "Submit" }}
      no={{ onClick: handleBack, title: "Keep Editing" }}>
      <Stack className="w-full h-full p-4 gap-3">
        <Details
          direction="row"
          label={placeholder.nationality.label}
          value={toTitleCase(requestedData.Nationality.Name)}
        />
        <Details
          direction="row"
          label={placeholder.citizenship.label}
          value={toTitleCase(requestedData.Citizenship.Name)}
        />
        <Details
          direction="row"
          label={placeholder.dateOfBirth.label}
          value={DateTimeUtils.getIsoDateWord(requestedData.BirthDate)}
        />
        <Details direction="row" label={placeholder.placeOfBirth.label} value={toTitleCase(requestedData.BirthPlace)} />
        <Details direction="row" label={placeholder.gender.label} value={requestedData.Gender.Name} />
        <Details direction="row" label={placeholder.bloodType.label} value={requestedData.BloodType.Name} />
        <Details direction="row" label={placeholder.civilStatus.label} value={requestedData.CivilStatus.Name} />
        <Details direction="row" label={placeholder.religion.label} value={requestedData.Religion.Name} />
        <Details direction="row" label={placeholder.weight.label} value={requestedData.Weight} />
        <Details direction="row" label={placeholder.height.label} value={requestedData.Height} />
        <Details direction="row" label={placeholder.mobileNumber.label} value={requestedData.MobileNo} />
        <Details direction="row" label={placeholder.telephoneNumber.label} value={requestedData.TelephoneNo} />
        <Details direction="row" label={placeholder.emailAddress.label} value={requestedData.Email} />
      </Stack>
    </Confirmation>
  );
}
