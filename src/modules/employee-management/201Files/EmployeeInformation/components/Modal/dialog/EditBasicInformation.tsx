import { DatePickerInput, FormGroup, Modal, NumberInput, Select, TextInput } from "@shared/components";
import { SimpleGrid, Stack } from "@mantine/core";
import { GenderSelector, NumberField } from "../../../ui";
import ModalFooterButton from "@shared/ui/modals/footer";
import { useFiles201Store } from "../../../store";
import { ModalName } from "../../../constant";
import { useEditERBasicInfoForm } from "@shared/hooks/useForm/ERBasicInformation";
import {
  bloodTypeArray,
  buildFullContactNo,
  citizenshipArray,
  civilStatusArray,
  genderArray,
  nationalityArray,
  religionArray,
  resolveLookupName,
} from "@shared/utils/sharedUtils";
import { placeholder } from "shared/assets/data/placeholder.json";
import ErrorNotification from "@shared/components/error-toast";
import { appendFormData } from "@shared/hooks/useAppendForm";
import { useEMProfileByIdQuery } from "../../../queries";
import { useEffect, useState } from "react";
import { MobileNumberInput } from "@shared/components/input-fields/mobile-number-input";
import { DiscardConfirmation } from "../confirmation";

type FormProps = ReturnType<typeof useEditERBasicInfoForm>;
interface Props {
  form: FormProps;
}

export function EditBasicInfoModal({ form }: Props) {
  const store = useFiles201Store();

  const [contactCountryCode, setContactCountryCode] = useState("+63");

  const { data: profileItem } = useEMProfileByIdQuery(store.selectedEmployeeId!);

  const existingValue = profileItem?.personalInformation;

  const handleOpen = store.openDialog === ModalName.BasicInformation;

  useEffect(() => {
    if (!handleOpen || !store.selectedEmployeeId) return;
    if (!existingValue) return;

    if (form.isDirty()) return;

    form.setValues({
      Nationality: { Id: existingValue.nationality.id, Name: existingValue.nationality.name },
      Citizenship: { Id: existingValue.citizenship.id, Name: existingValue.citizenship.name },
      Gender: { Id: existingValue.gender.id, Name: existingValue.gender.name },
      BloodType: { Id: existingValue.bloodType.id, Name: existingValue.bloodType.name },
      CivilStatus: { Id: existingValue.civilStatus.id, Name: existingValue.civilStatus.name },
      Religion: { Id: existingValue.religion.id, Name: existingValue.religion.name },
      BirthDate: existingValue.birthDate,
      BirthPlace: existingValue.birthPlace,
      Weight: existingValue.weight,
      Height: existingValue.height,
      Email: existingValue.contact.email,
      TelephoneNo: existingValue.contact.telephoneNo,
      MobileNo: existingValue.contact.mobileNo,
    });
  }, [handleOpen, store.selectedEmployeeId, profileItem, existingValue]);

  const handleClose = () => {
    if (form.isDirty()) {
      store.setDiscardConfirmation(ModalName.BasicInformation);
      return;
    }
    store.setDialog("");
    store.setViewRecord(true);
    store.setError("");
  };

  const handleSubmit = (values: typeof form.values) => {
    const formValues = {
      ...values,
      Nationality: {
        Id: Number(values.Nationality.Id),
        Name: resolveLookupName(nationalityArray, values.Nationality.Id),
      },
      Citizenship: {
        Id: Number(values.Citizenship.Id),
        Name: resolveLookupName(citizenshipArray, values.Citizenship.Id),
      },
      Gender: {
        Id: Number(values.Gender.Id),
        Name: resolveLookupName(genderArray, values.Gender.Id),
      },
      BloodType: {
        Id: Number(values.BloodType.Id),
        Name: resolveLookupName(bloodTypeArray, values.BloodType.Id),
      },
      CivilStatus: {
        Id: Number(values.CivilStatus.Id),
        Name: resolveLookupName(civilStatusArray, values.CivilStatus.Id),
      },
      Religion: {
        Id: Number(values.Religion.Id),
        Name: resolveLookupName(religionArray, values.Religion.Id),
      },
      MobileNo: buildFullContactNo(contactCountryCode, values.MobileNo),
    };

    const formData = new FormData();

    appendFormData(formData, formValues);
    store.setRequestBasicInformationData(formValues);
    store.setFormData(formData);
    store.setDialog("");
    store.setConfirmation(ModalName.BasicInformation);
  };

  if (!profileItem) return undefined;

  const formId = "update-basic-information";

  return (
    <Modal
      opened={handleOpen}
      onClose={handleClose}
      header="Edit Personal Information"
      formProps={{ id: formId, onSubmit: form.onSubmit(handleSubmit) }}
      footer={<ModalFooterButton formId={formId} labelSubmit="Update" handleClose={handleClose} />}
      children={
        <Stack className="overflow-hidden">
          <ErrorNotification errors={store.error} />
          <FormGroup>
            <GenderSelector
              label={placeholder.gender.label}
              data={genderArray}
              {...form.getInputProps("Gender.Id")}
              value={String(form.values.Gender.Id || "")}
              key={form.key("Gender.Id")}
            />
            <DatePickerInput
              label={placeholder.dateOfBirth.label}
              value={form.values.BirthDate}
              setValue={(iso) => form.setFieldValue("BirthDate", iso!)}
              error={form.errors.BirthDate}
            />
          </FormGroup>
          <FormGroup>
            <TextInput
              label={placeholder.placeOfBirth.label}
              placeholder={placeholder.placeOfBirth.placeholder}
              {...form.getInputProps("BirthPlace")}
              key={form.key("BirthPlace")}
            />
            <Select
              label={placeholder.civilStatus.label}
              placeholder={placeholder.civilStatus.placeholder}
              data={civilStatusArray}
              {...form.getInputProps("CivilStatus.Id")}
              value={String(form.values.CivilStatus.Id || "")}
              key={form.key("CivilStatus.Id")}
            />
          </FormGroup>

          <FormGroup>
            <Select
              label={placeholder.nationality.label}
              placeholder={placeholder.nationality.placeholder}
              data={nationalityArray}
              {...form.getInputProps("Nationality.Id")}
              value={String(form.values.Nationality.Id || "")}
              key={form.key("Nationality.Id")}
            />
            <Select
              label={placeholder.citizenship.label}
              placeholder={placeholder.citizenship.placeholder}
              data={citizenshipArray}
              {...form.getInputProps("Citizenship.Id")}
              value={String(form.values.Citizenship.Id || "")}
              key={form.key("Citizenship.Id")}
            />
            <Select
              label={placeholder.religion.label}
              placeholder={placeholder.religion.placeholder}
              data={religionArray}
              {...form.getInputProps("Religion.Id")}
              value={String(form.values.Religion.Id || "")}
              key={form.key("Religion.Id")}
            />
          </FormGroup>
          <FormGroup>
            <Select
              label={placeholder.bloodType.label}
              placeholder={placeholder.bloodType.placeholder}
              data={bloodTypeArray}
              {...form.getInputProps("BloodType.Id")}
              value={String(form.values.BloodType.Id || "")}
              key={form.key("BloodType.Id")}
            />
            <SimpleGrid className="grid-cols-1 md:grid-cols-2 w-full">
              <NumberField
                label={placeholder.weight.label}
                unit="kg"
                {...form.getInputProps("Weight")}
                key={form.key("Weight")}
              />
              <NumberField
                label={placeholder.height.label}
                unit="cm"
                {...form.getInputProps("Height")}
                key={form.key("Height")}
              />
            </SimpleGrid>
          </FormGroup>
          <FormGroup>
            <MobileNumberInput
              isCountryDisabled={true}
              label={placeholder.mobileNumber.label}
              placeholder={placeholder.mobileNumber.format}
              onCountryChange={setContactCountryCode}
              value={String(form.values.MobileNo ?? "").replace(contactCountryCode, "")}
              onChange={(e) => form.setFieldValue("MobileNo", e.currentTarget.value)}
              key={form.key("MobileNo")}
            />
            <NumberInput
              label={placeholder.telephoneNumber.label}
              placeholder={placeholder.telephoneNumber.format}
              maxLength={10}
              {...form.getInputProps("TelephoneNo")}
              key={form.key("TelephoneNo")}
            />
            <TextInput
              label={placeholder.emailAddress.label}
              placeholder={placeholder.emailAddress.placeholder}
              {...form.getInputProps("Email")}
              key={form.key("Email")}
            />
          </FormGroup>

          <DiscardConfirmation
            opened={store.isOpenDiscardConfirmation === ModalName.BasicInformation}
            onHandleDiscard={() => {
              form.reset();
              store.setDiscardConfirmation("");
              store.setDialog("");
              store.setViewRecord(true);
            }}
          />
        </Stack>
      }
    />
  );
}
