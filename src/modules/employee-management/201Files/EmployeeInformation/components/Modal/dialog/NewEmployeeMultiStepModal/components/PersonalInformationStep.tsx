import { Checkbox, Flex, Stack, Text } from "@mantine/core";
import { DatePickerInput, FormGroup, Select, TextInput } from "@shared/components";
import data from "@shared/assets/data/placeholder.json";
import { FormContainer } from "@/modules/employee-management/201Files/EmployeeInformation/ui/FormContainer";
import { GenderSelector, NumberField } from "@/modules/employee-management/201Files/EmployeeInformation/ui";
import { useEmployeeBuilderPersonalForm } from "@shared/hooks/useForm/EmployeeBuilderPersonal";
import {
  bloodTypeArray,
  citizenshipArray,
  civilStatusArray,
  genderArray,
  religionArray,
} from "@shared/utils/sharedUtils";
import { MobileNumberInput } from "@shared/components/input-fields/mobile-number-input";
import { useEffect, useState } from "react";
import { ModalName } from "@/modules/employee-management/201Files/EmployeeInformation/constant";
import { useFiles201Store } from "@/modules/employee-management/201Files/EmployeeInformation/store";
import { useNewEmployeeContext } from "../context";
import { useEmployyeeBuilderPersonalMutation } from "@/modules/employee-management/201Files/EmployeeInformation/api/mutation";
import { queryClient } from "@/services/client";
import { EMQueryName } from "@/modules/employee-management/201Files/EmployeeInformation/queries";
import { appendFormData } from "@shared/hooks/useAppendForm";
import { useProfileQuery } from "@shared/api/lookups";
import { DiscardConfirmation } from "../../../confirmation";

interface Props {
  form: ReturnType<typeof useEmployeeBuilderPersonalForm>;
}

export function PersonalInformationStep({ form }: Props) {
  const store = useFiles201Store();
  const { setFormId, nextStep, setOnSaveAsDraft, setOnSaveProceedNext, setOnDiscard } = useNewEmployeeContext();

  const formId = "personal-information-step";

  const { data: profleItem } = useProfileQuery();

  useEffect(() => {
    setFormId(formId);
    setOnSaveAsDraft(form.onSubmit(handleSaveAsDraft));
    setOnSaveProceedNext(form.onSubmit(handleProceedNext));
    setOnDiscard(handleDiscard);

    if (form.isDirty()) return;

    const personal = store.newEmployeeData?.personalInformation;

    form.setValues({
      NameEmployee: {
        LastName: personal?.name?.lastName ?? "",
        FirstName: personal?.name?.firstName ?? "",
        MiddleName: personal?.name?.middleName ?? "",
        Suffix: personal?.name?.suffix ?? "",
      },
      BasicPersonal: {
        Nationality: {
          Id: personal?.nationality?.id ?? 0,
          Name: personal?.nationality?.name ?? "",
        },
        Citizenship: {
          Id: personal?.citizenship?.id ?? 0,
          Name: personal?.citizenship?.name ?? "",
        },
        BirthDate: personal?.birthDate ?? "",
        BirthPlace: personal?.birthPlace ?? "",
        Gender: {
          Id: personal?.gender?.id ?? 0,
          Name: personal?.gender?.name ?? "",
        },
        BloodType: {
          Id: personal?.bloodType?.id ?? 0,
          Name: personal?.bloodType?.name ?? "",
        },
        CivilStatus: {
          Id: personal?.civilStatus?.id ?? 0,
          Name: personal?.civilStatus?.name ?? "",
        },
        Religion: {
          Id: personal?.religion?.id ?? 0,
          Name: personal?.religion?.name ?? "",
        },
        Weight: String(personal?.weight ?? ""),
        Height: String(personal?.height ?? ""),
        MobileNo: personal?.contact?.mobileNo ?? "",
        TelephoneNo: personal?.contact?.telephoneNo ?? "",
        Email: personal?.contact?.email ?? "",
      },
      AddressInformation: {
        Addresses: [
          {
            unit: personal?.address?.home ?? "",
            street: personal?.address.home ?? "",
            subdivision: personal?.address.home ?? "",
            barangay: personal?.address.home ?? "",
            city: personal?.address.home ?? "",
            zipCode: {
              id: personal?.address?.homeZipCode?.id ?? 0,
              name: personal?.address?.homeZipCode?.name ?? "",
            },
            landline: personal?.address?.homeLandline ?? "",
            mobileNo: personal?.address?.homeMobileNo ?? "",
            isPermanent: false,
          },
          {
            unit: personal?.address?.provincial ?? "",
            street: personal?.address?.provincial ?? "",
            subdivision: personal?.address?.provincial ?? "",
            barangay: personal?.address?.provincial ?? "",
            city: personal?.address?.provincial ?? "",
            zipCode: {
              id: personal?.address?.provincialZipCode?.id ?? 0,
              name: personal?.address?.provincialZipCode?.name ?? "",
            },
            landline: personal?.address?.provincialLandline ?? "",
            mobileNo: personal?.address?.provincialMobileNo ?? "",
            isPermanent: true,
          },
        ],
      },
      Code: store.newEmployeeData?.code ?? "",
      Guid: profleItem?.guid ?? "",
      IsComplete: false,
    });
  }, []);

  const placeholder = data.placeholder;

  const [contactCountryCode, setContactCountryCode] = useState("+63");

  const { mutate: builderPersonalMutate } = useEmployyeeBuilderPersonalMutation({
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [EMQueryName.ERProfileById] });
      form.reset();
      store.setError("");
    },
    id: store.newEmployeeId!,
  });

  const handleProceedNext = (values: typeof form.values) => {
    const formData = new FormData();
    appendFormData(formData, { ...values, isComplete: false });

    builderPersonalMutate(formData, {
      onSuccess: () => {
        nextStep();
      },
    });
  };

  const handleSaveAsDraft = (values: typeof form.values) => {
    const formData = new FormData();
    appendFormData(formData, { ...values, isComplete: false });

    builderPersonalMutate(formData, {
      onSuccess: (data) => {
        store.setNewEmployeeData(data);
        store.setViewRecord(true);
        store.setDialog("");
      },
    });
  };

  const handleDiscard = () => {
    if (form.isDirty()) {
      store.setDiscardConfirmation(ModalName.EmployeeBuilderPersonal);
      return;
    }
    store.setNewEmployeeData(store.newEmployeeData!);
    store.setNewEmployeeId(store.newEmployeeData?.id!);

    store.setDialog("");
    store.setError("");
  };

  return (
    <Stack>
      <FormContainer
        label="Basic Information"
        children={
          <>
            <FormGroup>
              <TextInput
                withAsterisk
                label={placeholder.lastName.label}
                placeholder={placeholder.lastName.placeholder}
                key={form.key("NameEmployee.LastName")}
                {...form.getInputProps("NameEmployee.LastName")}
              />
              <TextInput
                withAsterisk
                label={placeholder.firstName.label}
                placeholder={placeholder.firstName.placeholder}
                key={form.key("NameEmployee.FirstName")}
                {...form.getInputProps("NameEmployee.FirstName")}
              />
              <TextInput
                label={placeholder.middleName.label}
                placeholder={placeholder.middleName.placeholder}
                key={form.key("NameEmployee.MiddleName")}
                {...form.getInputProps("NameEmployee.MiddleName")}
              />
              <TextInput
                label={placeholder.suffix.label}
                placeholder={placeholder.suffix.placeholder}
                key={form.key("NameEmployee.Suffix")}
                {...form.getInputProps("NameEmployee.Suffix")}
              />
            </FormGroup>
            <FormGroup>
              <GenderSelector
                label={placeholder.gender.label}
                data={genderArray}
                {...form.getInputProps("BasicPersonal.Gender.Id")}
                value={String(form.values.BasicPersonal.Gender.Id || "")}
                key={form.key("BasicPersonal.Gender.Id")}
              />
              <DatePickerInput
                label={placeholder.dateOfBirth.label}
                value={form.values.BasicPersonal.BirthDate}
                setValue={(iso) => form.setFieldValue("BasicPersonal.BirthDate", iso!)}
                error={form.errors.BirthDate}
              />

              <TextInput
                label={placeholder.placeOfBirth.label}
                placeholder={placeholder.placeOfBirth.placeholder}
                key={form.key("BasicPersonal.BirthPlace")}
                {...form.getInputProps("BasicPersonal.BirthPlace")}
              />
              <Select
                allowDeselect={false}
                label={placeholder.civilStatus.label}
                placeholder={placeholder.civilStatus.placeholder}
                value={String(form.values.BasicPersonal.CivilStatus.Id || "")}
                data={civilStatusArray}
                key={form.key("BasicPersonal.CivilStatus.Id")}
                {...form.getInputProps("BasicPersonal.CivilStatus.Id")}
                onChange={(val) => {
                  const selected = civilStatusArray.find((item) => String(item.value) === val);
                  form.setFieldValue("BasicPersonal.CivilStatus", {
                    Id: Number(val),
                    Name: selected?.label ?? "",
                  });
                }}
              />
            </FormGroup>
            <FormGroup>
              <Select
                allowDeselect={false}
                label={placeholder.citizenship.label}
                placeholder={placeholder.citizenship.placeholder}
                value={String(form.values.BasicPersonal.Citizenship.Id || "")}
                data={citizenshipArray}
                key={form.key("BasicPersonal.Citizenship.Id")}
                {...form.getInputProps("BasicPersonal.Citizenship.Id")}
                onChange={(val) => {
                  const selected = citizenshipArray.find((item) => String(item.value) === val);
                  form.setFieldValue("BasicPersonal.Citizenship", {
                    Id: Number(val),
                    Name: selected?.label ?? "",
                  });
                }}
              />
              <Select
                label={placeholder.religion.label}
                placeholder={placeholder.religion.placeholder}
                value={String(form.values.BasicPersonal.Religion.Id || "")}
                allowDeselect={false}
                data={religionArray}
                key={form.key("BasicPersonal.Religion.Id")}
                {...form.getInputProps("BasicPersonal.Religion.Id")}
                onChange={(val) => {
                  const selected = religionArray.find((item) => String(item.value) === val);
                  form.setFieldValue("BasicPersonal.Religion", {
                    Id: Number(val),
                    Name: selected?.label ?? "",
                  });
                }}
              />

              <Select
                label={placeholder.bloodType.label}
                placeholder={placeholder.bloodType.placeholder}
                value={String(form.values.BasicPersonal.BloodType.Id || "")}
                allowDeselect={false}
                data={bloodTypeArray}
                key={form.key("BasicPersonal.BloodType.Id")}
                {...form.getInputProps("BasicPersonal.BloodType.Id")}
                onChange={(val) => {
                  const selected = bloodTypeArray.find((item) => String(item.value) === val);
                  form.setFieldValue("BasicPersonal.BloodType", {
                    Id: Number(val),
                    Name: selected?.label ?? "",
                  });
                }}
              />
              <Flex className="gap-4 w-full">
                <NumberField
                  label={placeholder.weight.label}
                  unit="kg"
                  {...form.getInputProps("BasicPersonal.Weight")}
                  key={form.key("BasicPersonal.Weight")}
                />
                <NumberField
                  label={placeholder.height.label}
                  unit="cm"
                  {...form.getInputProps("BasicPersonal.Height")}
                  key={form.key("BasicPersonal.Height")}
                />
              </Flex>
            </FormGroup>
          </>
        }
      />
      <FormContainer
        label="Contact Information"
        children={
          <FormGroup>
            <MobileNumberInput
              isCountryDisabled={true}
              label={placeholder.mobileNumber.label}
              placeholder={placeholder.mobileNumber.format}
              onCountryChange={setContactCountryCode}
              value={String(form.values.BasicPersonal.MobileNo ?? "").replace(contactCountryCode, "")}
              onChange={(e) => form.setFieldValue("BasicPersonal.MobileNo", e.currentTarget.value)}
              key={form.key("BasicPersonal.MobileNo")}
            />
            <TextInput
              label={placeholder.telephoneNumber.label}
              placeholder={placeholder.telephoneNumber.placeholder}
              key={form.key("BasicPersonal.TelephoneNo")}
              {...form.getInputProps("BasicPersonal.TelephoneNo")}
            />
            <TextInput
              label={placeholder.emailAddress.label}
              placeholder={placeholder.emailAddress.placeholder}
              key={form.key("BasicPersonal.Email")}
              {...form.getInputProps("BasicPersonal.Email")}
            />
          </FormGroup>
        }
      />
      <Stack>
        <FormContainer label="Address Information">
          <Text children="Present Address" className="text-[var(--dark-gray)]" />
          <FormGroup>
            <TextInput
              label={placeholder.houseNumber.label}
              placeholder={placeholder.houseNumber.placeholder}
              key={form.key("AddressInformation.Addresses.0.unit")}
              {...form.getInputProps("AddressInformation.Addresses.unit")}
            />
            <TextInput
              label={placeholder.streetName.label}
              placeholder={placeholder.streetName.placeholder}
              key={form.key("AddressInformation.Addresses.0.street")}
              {...form.getInputProps("AddressInformation.Addresses.street")}
            />
            <TextInput
              label={placeholder.subdivision.label}
              placeholder={placeholder.subdivision.placeholder}
              key={form.key("AddressInformation.Addresses.0.subdivision")}
              {...form.getInputProps("AddressInformation.Addresses.subdivision")}
            />
          </FormGroup>

          <FormGroup>
            <TextInput
              label={placeholder.barangay.label}
              placeholder={placeholder.barangay.placeholder}
              key={form.key("AddressInformation.Addresses.0.barangay")}
              {...form.getInputProps("AddressInformation.Addresses.barangay")}
            />
            <TextInput
              label={placeholder.streetName.label}
              placeholder={placeholder.streetName.placeholder}
              key={form.key("AddressInformation.Addresses.0.city")}
              {...form.getInputProps("AddressInformation.Addresses.city")}
            />
            <TextInput
              label={placeholder.subdivision.label}
              placeholder={placeholder.subdivision.placeholder}
              key={form.key("AddressInformation.Addresses.0.zipCode")}
              {...form.getInputProps("AddressInformation.Addresses.zipCode")}
            />
          </FormGroup>
        </FormContainer>
        <Flex className="items-center gap-4">
          <Text children="Permanent Address" className="text-[var(--dark-gray)]" />
          <Checkbox label="Same as above" />
        </Flex>
      </Stack>

      <DiscardConfirmation
        opened={store.isOpenDiscardConfirmation === ModalName.EmployeeBuilderPersonal}
        onHandleDiscard={() => {
          form.reset();
          store.setDiscardConfirmation("");
          store.setDialog("");
          store.setSelectedEmployeeId(store.newEmployeeId);
          store.setViewRecord(true);
        }}
      />
    </Stack>
  );
}
