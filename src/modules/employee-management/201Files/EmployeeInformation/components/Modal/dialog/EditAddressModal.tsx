import { FormGroup, Modal, NumberInput, Select, TextInput } from "@shared/components";
import { Checkbox, Flex, Stack, Text } from "@mantine/core";
import ModalFooterButton from "@shared/ui/modals/footer";
import ErrorNotification from "@shared/components/error-toast";
import { MobileNumberInput } from "@shared/components/input-fields/mobile-number-input";
import { appendFormData } from "@shared/hooks/useAppendForm";
import { resolveLookupName, zipCodeArray } from "@shared/utils/sharedUtils";
import { useEffect, useState } from "react";
import countryCodeDate from "shared/assets/data/country-phone-code.json";
import { useFiles201Store } from "../../../store";
import { placeholder } from "shared/assets/data/placeholder.json";
import { ERAddressFormProps, erAddressItems, useEditERAddressForm } from "@shared/hooks/useForm/ERAddress";
import { ModalName } from "../../../constant";
import { useEMProfileByIdQuery } from "../../../queries";
import { DiscardConfirmation } from "../confirmation";

type FormProps = ReturnType<typeof useEditERAddressForm>;

interface Props {
  form: FormProps;
}

export function EditAddressModal({ form }: Props) {
  const store = useFiles201Store();

  const countryCode = countryCodeDate.countryCode[0].label;

  const [_presentCode, setPresentCode] = useState(countryCode);
  const [_permanentCode, setPermanentCode] = useState(countryCode);

  const { data: existingValue } = useEMProfileByIdQuery(store.selectedEmployeeId!);

  const openModal = store.openDialog === ModalName.Address;

  const address = existingValue?.personalInformation?.address;

  useEffect(() => {
    if (!openModal || !store.selectedEmployeeId) return;
    if (!address) return;
    if (form.isDirty()) return;

    form.setValues([
      {
        unit: address.home ?? "",
        street: "",
        subdivision: "",
        barangay: "",
        city: "",
        zipCode: {
          id: address.homeZipCode?.id ?? 0,
          name: address.homeZipCode?.name ?? "",
        },
        landline: address.homeLandline ?? "",
        mobileNo: address.homeMobileNo ?? "",
        isPermanent: false,
      },
      {
        unit: address.provincial ?? "",
        street: "",
        subdivision: "",
        barangay: "",
        city: "",
        zipCode: {
          id: address.provincialZipCode?.id ?? 0,
          name: address.provincialZipCode?.name ?? "",
        },
        landline: address.provincialLandline ?? "",
        mobileNo: address.provincialMobileNo ?? "",
        isPermanent: false,
      },
    ]);
  }, [openModal, store.selectedEmployeeId, address]);

  if (!existingValue) return null;

  const formId = "update-employee-profile-address";
  const headerStyle = "text-[var(--dark-gray)] font-semibold ";

  const handleClose = () => {
    if (form.isDirty()) {
      store.setDiscardConfirmation(ModalName.Address);
      return;
    }
    store.setDialog("");
    store.setViewRecord(true);
    store.setError("");
  };

  const handleSameAsAbove = (checked: boolean) => {
    form.setFieldValue("0.isPermanent", checked);

    form.setValues((values) => {
      const present = values[0]!;

      if (!checked) {
        return [
          present,
          {
            ...erAddressItems,
            isPermanent: false,
          },
        ];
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

  const handleSubmit = (values: ERAddressFormProps) => {
    const presentAdd = values[0];
    const presentAddress = {
      unit: presentAdd.unit,
      street: presentAdd.street,
      subdivision: presentAdd.subdivision,
      barangay: presentAdd.barangay,
      city: presentAdd.city,
      zipCode: {
        id: Number(presentAdd.zipCode.id) ?? 0,
        name: resolveLookupName(zipCodeArray, presentAdd.zipCode.id ?? 0),
      },
      landline: presentAdd.landline,
      mobileNo: presentAdd.mobileNo,
      isPermanent: presentAdd.isPermanent,
    };

    const permanentAddress = {
      unit: values?.[0]?.isPermanent ? values?.[0]?.unit : (values?.[1]?.unit ?? ""),
      street: values?.[0]?.isPermanent ? values?.[0]?.street : (values?.[1]?.street ?? ""),
      subdivision: values?.[0]?.isPermanent ? values?.[0]?.subdivision : (values?.[1]?.subdivision ?? ""),
      barangay: values?.[0]?.isPermanent ? values?.[0]?.barangay : (values?.[1]?.barangay ?? ""),
      city: values?.[0]?.isPermanent ? values?.[0]?.city : (values?.[1]?.city ?? ""),
      zipCode: {
        id: values?.[0]?.isPermanent ? Number(values?.[0]?.zipCode.id ?? 0) : Number(values?.[1]?.zipCode.id ?? 0),
        name: values?.[0]?.isPermanent
          ? resolveLookupName(zipCodeArray, values?.[0]?.zipCode.id ?? 0)
          : resolveLookupName(zipCodeArray, values?.[1]?.zipCode.id ?? 0),
      },
      landline: values?.[0]?.isPermanent ? values?.[0]?.landline : (values?.[1]?.landline ?? ""),
      mobileNo: values?.[0]?.isPermanent ? values?.[0]?.mobileNo : (values?.[1]?.mobileNo ?? ""),
      isPermanent: values?.[0]?.isPermanent,
    };

    const payload = {
      Addresses: [presentAddress, permanentAddress],
    };

    const formData = new FormData();
    appendFormData(formData, payload);
    store.setRequestAddressData([presentAddress, permanentAddress]);
    store.setFormData(formData);
    store.setDialog("");
    store.setConfirmation(ModalName.Address);
  };

  const disablePermanent = form?.values?.[0]?.isPermanent;

  return (
    <Modal
      opened={store.openDialog === ModalName.Address}
      onClose={handleClose}
      header="Edit Address Information"
      formProps={{ id: formId, onSubmit: form.onSubmit(handleSubmit) }}
      footer={<ModalFooterButton formId={formId} labelSubmit="Update" handleClose={handleClose} />}>
      <Stack gap={32}>
        <ErrorNotification errors={store.error} />

        <Stack>
          <Text className={headerStyle}>Present Address</Text>

          <FormGroup>
            <TextInput
              label={placeholder.houseNumber.label}
              placeholder={placeholder.houseNumber.placeholder}
              {...form.getInputProps("0.unit")}
              key={form.key("0.unit")}
            />
            <TextInput
              label={placeholder.streetName.label}
              placeholder={placeholder.streetName.placeholder}
              {...form.getInputProps("0.street")}
              key={form.key("0.street")}
            />
          </FormGroup>

          <FormGroup>
            <TextInput
              label={placeholder.subdivision.label}
              placeholder={placeholder.subdivision.placeholder}
              {...form.getInputProps("0.subdivision")}
              key={form.key("0.subdivision")}
            />
            <TextInput
              label={placeholder.city.label}
              placeholder={placeholder.city.placeholder}
              {...form.getInputProps("0.city")}
              key={form.key("0.city")}
            />
          </FormGroup>

          <FormGroup>
            <TextInput
              label={placeholder.barangay.label}
              placeholder={placeholder.barangay.placeholder}
              {...form.getInputProps("0.barangay")}
              key={form.key("0.unit")}
            />
            <Select
              label={placeholder.zipCode.label}
              placeholder={placeholder.zipCode.selectPlaceholder}
              data={zipCodeArray}
              {...form.getInputProps("0.zipCode.id")}
              key={form.key("0.zipCode.id")}
            />
          </FormGroup>

          <FormGroup>
            <MobileNumberInput
              isCountryDisabled={true}
              label={placeholder.mobileNumber.label}
              placeholder={placeholder.mobileNumber.format}
              onCountryChange={setPresentCode}
              {...form.getInputProps("0.mobileNo")}
              key={form.key("0.mobileNo")}
            />
            <NumberInput
              label={placeholder.landline.label}
              placeholder={placeholder.landline.format}
              maxLength={10}
              {...form.getInputProps("0.landline")}
              key={form.key("0.landline")}
            />
          </FormGroup>
        </Stack>

        <Stack>
          <Flex align="center" gap={12}>
            <Text className={headerStyle}>Permanent Address</Text>
            <Checkbox
              label="Same as above"
              checked={form.values[0].isPermanent}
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
              label={placeholder.houseNumber.label}
              placeholder={placeholder.houseNumber.placeholder}
              {...form.getInputProps("1.unit")}
              key={form.key("1.unit")}
            />
            <TextInput
              isDisabled={disablePermanent}
              label={placeholder.streetName.label}
              placeholder={placeholder.streetName.placeholder}
              {...form.getInputProps("1.street")}
              key={form.key("1.street")}
            />
          </FormGroup>

          <FormGroup>
            <TextInput
              isDisabled={disablePermanent}
              label={placeholder.subdivision.label}
              placeholder={placeholder.subdivision.placeholder}
              {...form.getInputProps("1.subdivision")}
              key={form.key("1.subdivision")}
            />
            <TextInput
              isDisabled={disablePermanent}
              label={placeholder.city.label}
              placeholder={placeholder.city.placeholder}
              {...form.getInputProps("1.city")}
              key={form.key("1.city")}
            />
          </FormGroup>

          <FormGroup>
            <TextInput
              isDisabled={disablePermanent}
              label={placeholder.barangay.label}
              placeholder={placeholder.barangay.placeholder}
              {...form.getInputProps("1.barangay")}
              key={form.key("1.barangay")}
            />
            <Select
              isDisabled={disablePermanent}
              label={placeholder.zipCode.label}
              data={zipCodeArray}
              placeholder={placeholder.zipCode.placeholder}
              {...form.getInputProps("1.zipCode.id")}
              key={form.key("1.zipCode.id")}
            />
          </FormGroup>

          <FormGroup>
            <MobileNumberInput
              disabled={disablePermanent}
              isCountryDisabled={true}
              label={placeholder.mobileNumber.label}
              placeholder={placeholder.mobileNumber.format}
              onCountryChange={setPermanentCode}
              {...form.getInputProps("1.mobileNo")}
              key={form.key("1.mobileNo")}
            />
            <NumberInput
              isDisabled={disablePermanent}
              label={placeholder.landline.label}
              placeholder={placeholder.landline.format}
              maxLength={10}
              {...form.getInputProps("1.landline")}
              key={form.key("1.landline")}
            />
          </FormGroup>
        </Stack>
      </Stack>

      <DiscardConfirmation
        opened={store.isOpenDiscardConfirmation === ModalName.Address}
        onHandleDiscard={() => {
          form.reset();
          store.setDiscardConfirmation("");
          store.setDialog("");
          store.setViewRecord(true);
        }}
      />
    </Modal>
  );
}
