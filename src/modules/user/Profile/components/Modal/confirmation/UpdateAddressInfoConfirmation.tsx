import Confirmation from "@shared/ui/modals/confirmation";
import { useProfileStore } from "../../../store";
import { ScrollArea, Stack, Text } from "@mantine/core";
import Details from "@shared/ui/display/Details";
import labelData from "shared/assets/data/placeholder.json";
import { useAddressInfoMutation } from "../../../api/mutation";
import { queryClient } from "@/services/client";
import { AlertName } from "../alert/SuccessAlert";
import { profileAddressFormValues, useEditProfileAddressForm } from "@shared/hooks/useForm/ProfileAddress";

type FormProps = ReturnType<typeof useEditProfileAddressForm>;

interface Props {
  editAddressInfoForm: FormProps;
}

export function UpdateAddressInfoConfirmation({ editAddressInfoForm }: Props) {
  const { ...props } = useProfileStore();

  const handleClose = () => props.setUpdateAddressInfo(false);

  const label = labelData.placeholder;

  const handleBack = () => {
    props.setUpdateAddressInfo(false);
    props.setEditAddressInfo(true);
  };

  const handleSubmit = () => {
    props.setUpdateAddressInfo(false);
    props.setSuccessAlert(AlertName.AddressInfo);
    queryClient.invalidateQueries({ queryKey: ["profile"] });
    props.setRequestedAddressData(profileAddressFormValues);
    editAddressInfoForm.reset();
  };

  const { mutate: updateAddressInfo, isPending } = useAddressInfoMutation({
    onSuccess: handleSubmit,
    formData: props.formData,
  });

  const present = props.requestedAddressData?.[0];
  if (!present) return undefined;

  const permanent = props.requestedAddressData?.[1];
  if (!permanent) return undefined;

  return (
    <Confirmation
      opened={props.isOpenUpdateAddressInfo}
      onClose={handleClose}
      variant="warning"
      title="Update Information?"
      isLoading={isPending}
      yes={{
        onClick: () => updateAddressInfo(),
        title: "Update",
      }}
      no={{
        onClick: handleBack,
        title: "Back",
      }}>
      <ScrollArea h={320}>
        <Stack className="w-full h-full p-4 gap-3">
          <Text className="text-[var(--dark-gray)] font-semibold" children="Present Address" />
          <Details direction="row" label={label.houseNumber.label} value={present.unit} />
          <Details direction="row" label={label.streetName.label} value={present.street} />
          <Details direction="row" label={label.subdivision.label} value={present.subdivision} />
          <Details direction="row" label={label.city.label} value={present.city} />
          <Details direction="row" label={label.barangay.label} value={present.barangay} />
          <Details direction="row" label={label.zipCode.label} value={present.zipCode.name} />
          <Details direction="row" label={label.mobileNumber.label} value="" />
          <Details direction="row" label={label.landline.label} value={present.landline} />
        </Stack>
        <Stack className="w-full h-full p-4 gap-3">
          <Text className="text-[var(--dark-gray)] font-semibold" children="Permanent Address" />
          <Details direction="row" label={label.houseNumber.label} value={permanent.unit} />
          <Details direction="row" label={label.streetName.label} value={permanent.street} />
          <Details direction="row" label={label.subdivision.label} value={permanent.subdivision} />
          <Details direction="row" label={label.city.label} value={permanent.city} />
          <Details direction="row" label={label.barangay.label} value={permanent.barangay} />
          <Details direction="row" label={label.zipCode.label} value={permanent.zipCode.name} />
          <Details direction="row" label={label.mobileNumber.label} value="" />
          <Details direction="row" label={label.landline.label} value={permanent.landline} />
        </Stack>
      </ScrollArea>
    </Confirmation>
  );
}
