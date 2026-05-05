import Confirmation from "@shared/ui/modals/confirmation";
import { ScrollArea, Stack, Text } from "@mantine/core";
import Details from "@shared/ui/display/Details";
import { placeholder } from "shared/assets/data/placeholder.json";
import { queryClient } from "@/services/client";
import { useFiles201Store } from "../../../store";
import { ModalName } from "../../../constant";
import { erAddressFormValues, useEditERAddressForm } from "@shared/hooks/useForm/ERAddress";
import { useEPAddressMutation } from "../../../api/mutation";
import { EMQueryName } from "../../../queries";

type FormProps = ReturnType<typeof useEditERAddressForm>;

interface Props {
  form: FormProps;
}

export function UpdateAddressInfoConfirmation({ form }: Props) {
  const store = useFiles201Store();

  const handleClose = () => {
    store.setConfirmation("");
    store.setDialog(ModalName.Address);
  };

  const handleSubmit = () => {
    store.setConfirmation("");
    store.setSuccessAlert(ModalName.Address);
    queryClient.invalidateQueries({ queryKey: [EMQueryName.ERProfileById] });
    store.setRequestAddressData(erAddressFormValues);
    form.reset();
    store.setError("");
  };

  const { mutate: updateAddressInfo, isPending } = useEPAddressMutation({
    onSuccess: handleSubmit,
    formData: store.formData,
    id: store.selectedEmployeeId!,
  });

  const present = store.requestAddressData?.[0];
  if (!present) return undefined;

  const permanent = store.requestAddressData?.[1];
  if (!permanent) return undefined;

  return (
    <Confirmation
      opened={store.openConfirmation === ModalName.Address}
      onClose={handleClose}
      variant="warning"
      title="Update Information?"
      isLoading={isPending}
      yes={{
        onClick: () => updateAddressInfo(),
        title: "Update",
      }}
      no={{
        onClick: handleClose,
        title: "Back",
      }}>
      <ScrollArea h={320}>
        <Stack className="w-full h-full p-4 gap-3">
          <Text className="text-[var(--dark-gray)] font-semibold" children="Present Address" />
          <Details direction="row" label={placeholder.houseNumber.label} value={present.unit} />
          <Details direction="row" label={placeholder.streetName.label} value={present.street} />
          <Details direction="row" label={placeholder.subdivision.label} value={present.subdivision} />
          <Details direction="row" label={placeholder.city.label} value={present.city} />
          <Details direction="row" label={placeholder.barangay.label} value={present.barangay} />
          <Details direction="row" label={placeholder.zipCode.label} value={present.zipCode.name} />
          <Details direction="row" label={placeholder.mobileNumber.label} value={present.mobileNo} />
          <Details direction="row" label={placeholder.landline.label} value={present.landline} />
        </Stack>
        <Stack className="w-full h-full p-4 gap-3">
          <Text className="text-[var(--dark-gray)] font-semibold" children="Permanent Address" />
          <Details direction="row" label={placeholder.houseNumber.label} value={permanent.unit} />
          <Details direction="row" label={placeholder.streetName.label} value={permanent.street} />
          <Details direction="row" label={placeholder.subdivision.label} value={permanent.subdivision} />
          <Details direction="row" label={placeholder.city.label} value={permanent.city} />
          <Details direction="row" label={placeholder.barangay.label} value={permanent.barangay} />
          <Details direction="row" label={placeholder.zipCode.label} value={permanent.zipCode.name} />
          <Details direction="row" label={placeholder.mobileNumber.label} value={permanent.mobileNo} />
          <Details direction="row" label={placeholder.landline.label} value={permanent.landline} />
        </Stack>
      </ScrollArea>
    </Confirmation>
  );
}
