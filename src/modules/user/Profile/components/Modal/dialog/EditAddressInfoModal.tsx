import { FormGroup, Modal, NumberInput, Select, TextInput } from "@shared/components";
import { Checkbox, Flex, Stack, Text } from "@mantine/core";
import { useProfileStore } from "../../../store";
import ModalFooterButton from "@shared/ui/modals/footer";
import ErrorNotification from "@shared/components/error-toast";
import inputField from "shared/assets/data/placeholder.json";
import { MobileNumberInput } from "@shared/components/input-fields/mobile-number-input";
import { appendFormData } from "@shared/hooks/useAppendForm";
import { useSetTimer } from "@shared/utils/SetTimer";
import { ProfileAddressFormProps, useEditProfileAddressForm } from "@shared/hooks/useForm/ProfileAddress";
import { resolveLookupName, zipCodeArray } from "@shared/utils/sharedUtils";
import { useState } from "react";
import countryCodeDate from "shared/assets/data/country-phone-code.json";

type FormProps = ReturnType<typeof useEditProfileAddressForm>;

interface Props {
  editAddressForm: FormProps;
}

export function EditAddressInfoModal({ editAddressForm }: Props) {
  const field = inputField.placeholder;
  const { ...props } = useProfileStore();

  const countryCode = countryCodeDate.countryCode[0].label;

  const [_presentCode, setPresentCode] = useState(countryCode);
  const [_permanentCode, setPermanentCode] = useState(countryCode);

  const handleClose = () => props.setEditAddressInfo(false);

  const handleSameAsAbove = (checked: boolean) => {
    editAddressForm.setFieldValue("0.isPermanent", checked);

    editAddressForm.setValues((values) => {
      const present = values[0]!;

      if (!checked) {
        return [present];
      }

      return [
        present,
        {
          ...present,
          isPermanent: present.isPermanent,
          zipCode: {
            id: present.zipCode.id,
            name: resolveLookupName(zipCodeArray, present.zipCode.id),
          },
          landline: present.landline,
        },
      ];
    });
  };

  const handleSubmit = (values: ProfileAddressFormProps) => {
    const presentAdd = values[0];
    const presentAddress = {
      unit: presentAdd.unit,
      street: presentAdd.street,
      subdivision: presentAdd.subdivision,
      barangay: presentAdd.barangay,
      city: presentAdd.city,
      zipCode: {
        id: Number(presentAdd.zipCode.id),
        name: resolveLookupName(zipCodeArray, presentAdd.zipCode.id),
      },

      landline: presentAdd.landline,
      isPermanent: presentAdd.isPermanent,
    };

    const permanentAddress = {
      unit: values?.[0]?.isPermanent ? values?.[0]?.unit : values?.[1]?.unit,
      street: values?.[0]?.isPermanent ? values?.[0]?.street : values?.[1]?.street,
      subdivision: values?.[0]?.isPermanent ? values?.[0]?.subdivision : values?.[1]?.subdivision,
      barangay: values?.[0]?.isPermanent ? values?.[0]?.barangay : values?.[1]?.barangay,
      city: values?.[0]?.isPermanent ? values?.[0]?.city : values?.[1]?.city,
      zipCode: {
        id: values?.[0]?.isPermanent ? Number(values?.[0]?.zipCode.id) : Number(values?.[1]?.zipCode.id),
        name: values?.[0]?.isPermanent
          ? resolveLookupName(zipCodeArray, values?.[0]?.zipCode.id)
          : resolveLookupName(zipCodeArray, values?.[1]?.zipCode.id),
      },
      landline: values?.[0]?.isPermanent ? values?.[0]?.landline : values?.[1]?.landline,

      isPermanent: values?.[0]?.isPermanent,
    };

    const payload = {
      Addresses: [presentAddress, permanentAddress],
    };

    const formData = new FormData();
    appendFormData(formData, payload);
    props.setRequestedAddressData([presentAddress, permanentAddress]);

    props.setFormData(formData);
    props.setEditAddressInfo(false);
    props.setUpdateAddressInfo(true);
  };

  useSetTimer(() => props.setError(""), props.isOpenEditAddressInfo);

  const disablePermanent = editAddressForm?.values?.[0]?.isPermanent;

  const formId = "update-address-info";

  const headerStyle = "text-[var(--dark-gray)] font-semibold ";

  return (
    <Modal
      opened={props.isOpenEditAddressInfo}
      onClose={handleClose}
      header="Edit Address Information"
      formProps={{ id: formId, onSubmit: editAddressForm.onSubmit(handleSubmit) }}
      footer={<ModalFooterButton formId={formId} labelSubmit="Update" handleClose={handleClose} />}>
      <Stack gap={32}>
        <ErrorNotification errors={props.error} />

        <Stack>
          <Text className={headerStyle}>Present Address</Text>

          <FormGroup>
            <TextInput
              label={field.houseNumber.label}
              placeholder={field.houseNumber.placeholder}
              {...editAddressForm.getInputProps("0.unit")}
            />
            <TextInput
              label={field.streetName.label}
              placeholder={field.streetName.placeholder}
              {...editAddressForm.getInputProps("0.street")}
            />
          </FormGroup>

          <FormGroup>
            <TextInput
              label={field.subdivision.label}
              placeholder={field.subdivision.placeholder}
              {...editAddressForm.getInputProps("0.subdivision")}
            />
            <TextInput
              label={field.city.label}
              placeholder={field.city.placeholder}
              {...editAddressForm.getInputProps("0.city")}
            />
          </FormGroup>

          <FormGroup>
            <TextInput
              label={field.barangay.label}
              placeholder={field.barangay.placeholder}
              {...editAddressForm.getInputProps("0.barangay")}
            />
            <Select
              label={field.zipCode.label}
              placeholder={field.zipCode.selectPlaceholder}
              data={zipCodeArray}
              {...editAddressForm.getInputProps("0.zipCode.id")}
              key={editAddressForm.key("0.zipCode.id")}
            />
          </FormGroup>

          <FormGroup>
            <MobileNumberInput
              disabled
              label={field.mobileNumber.label}
              placeholder={field.mobileNumber.placeholder}
              onCountryChange={setPresentCode}
            />
            <NumberInput
              label={field.landline.label}
              placeholder={field.landline.placeholder}
              {...editAddressForm.getInputProps("0.landline")}
              key={editAddressForm.key("0.landline")}
            />
          </FormGroup>
        </Stack>

        <Stack>
          <Flex align="center" gap={12}>
            <Text className={headerStyle}>Permanent Address</Text>
            <Checkbox
              label="Same as above"
              checked={editAddressForm.values[0].isPermanent}
              onChange={(e) => handleSameAsAbove(e.currentTarget.checked)}
              styles={{
                label: {
                  color: "var(--dark-gray)",
                },
              }}
            />
          </Flex>

          <FormGroup>
            <TextInput
              isDisabled={disablePermanent}
              label={field.houseNumber.label}
              placeholder={field.houseNumber.placeholder}
              {...editAddressForm.getInputProps("1.unit")}
            />
            <TextInput
              isDisabled={disablePermanent}
              label={field.streetName.label}
              placeholder={field.streetName.placeholder}
              {...editAddressForm.getInputProps("1.street")}
            />
          </FormGroup>

          <FormGroup>
            <TextInput
              isDisabled={disablePermanent}
              label={field.subdivision.label}
              placeholder={field.subdivision.placeholder}
              {...editAddressForm.getInputProps("1.subdivision")}
            />
            <TextInput
              isDisabled={disablePermanent}
              label={field.city.label}
              placeholder={field.city.placeholder}
              {...editAddressForm.getInputProps("1.city")}
            />
          </FormGroup>

          <FormGroup>
            <TextInput
              isDisabled={disablePermanent}
              label={field.barangay.label}
              placeholder={field.barangay.placeholder}
              {...editAddressForm.getInputProps("1.barangay")}
            />
            <Select
              isDisabled={disablePermanent}
              label={field.zipCode.label}
              data={zipCodeArray}
              placeholder={field.zipCode.placeholder}
              {...editAddressForm.getInputProps("1.zipCode.id")}
              key={editAddressForm.key("1.zipCode.id")}
            />
          </FormGroup>

          <FormGroup>
            <MobileNumberInput
              disabled
              label={field.mobileNumber.label}
              placeholder={field.mobileNumber.placeholder}
              onCountryChange={setPermanentCode}
            />
            <NumberInput
              isDisabled={disablePermanent}
              label={field.landline.label}
              placeholder={field.landline.placeholder}
              {...editAddressForm.getInputProps("1.landline")}
              key={editAddressForm.key("1.landline")}
            />
          </FormGroup>
        </Stack>
      </Stack>
    </Modal>
  );
}
