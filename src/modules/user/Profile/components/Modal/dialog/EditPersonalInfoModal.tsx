import { DatePickerInput, FormGroup, Modal, Select, TextInput } from "@shared/components";
import { useProfileStore } from "../../../store";
import { Stack } from "@mantine/core";
import inputData from "shared/assets/data/placeholder.json";
import ModalFooterButton from "@shared/ui/modals/footer";
import { MobileNumberInput } from "@shared/components/input-fields/mobile-number-input";
import { useEditPersonalInfoForm } from "@shared/hooks/useForm/Profile";
import { useSetTimer } from "@shared/utils/SetTimer";
import { appendFormData } from "@shared/hooks/useAppendForm";
import {
  bloodTypeArray,
  buildFullContactNo,
  citizenshipArray,
  civilStatusArray,
  nationalityArray,
  religionArray,
  resolveLookupName,
} from "@shared/utils/sharedUtils";
import ErrorNotification from "@shared/components/error-toast";
import { useState } from "react";
import { DiscardName } from "../confirmation/DiscardConfirmation";
import { NumberField } from "@/modules/employee-management/201Files/EmployeeInformation/ui";

type FormProps = ReturnType<typeof useEditPersonalInfoForm>;
interface Props {
  editPersonalInfoForm: FormProps;
}

export function EditPersonalInfoModal({ editPersonalInfoForm }: Props) {
  const [contactCountryCode, setContactCountryCode] = useState("+63");

  const { ...props } = useProfileStore();
  const field = inputData.placeholder;

  const handleClose = () => {
    if (editPersonalInfoForm.isDirty()) props.setDiscardConfirmation(DiscardName.Personalnfo);
    return props.setEditPersonalInfo(false);
  };

  const handleSubmit = (values: typeof editPersonalInfoForm.values) => {
    const normalizedValues = {
      ...values,
      ContactNo: buildFullContactNo(contactCountryCode, values.ContactNo),

      Nationality: {
        Id: Number(values.Nationality.Id),
        Name: resolveLookupName(nationalityArray, values.Nationality.Id),
      },
      Citizenship: {
        Id: Number(values.Citizenship.Id),
        Name: resolveLookupName(citizenshipArray, values.Citizenship.Id),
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
    };

    props.setRequestedPersonalData(normalizedValues);

    const formData = new FormData();
    appendFormData(formData, normalizedValues);

    props.setFormData(formData);
    props.setEditPersonalInfo(false);
    props.setUpdatePersonalInfo(true);
  };

  useSetTimer(() => props.setError(""), props.isOpenEditPersonalInfo);

  return (
    <Modal
      opened={props.isOpenEditPersonalInfo}
      onClose={handleClose}
      header="Edit Personal Information"
      formProps={{ id: "update-personal-info", onSubmit: editPersonalInfoForm.onSubmit(handleSubmit) }}
      footer={<ModalFooterButton formId="update-personal-info" handleClose={handleClose} labelSubmit="Update" />}>
      <Stack>
        <ErrorNotification errors={props.error} />
        <FormGroup>
          <Select
            label={field.nationality.label}
            placeholder={field.nationality.placeholder}
            data={nationalityArray}
            {...editPersonalInfoForm.getInputProps("Nationality.Id")}
            key={editPersonalInfoForm.key("Nationality.Id")}
          />
          <Select
            label={field.citizenship.label}
            placeholder={field.citizenship.placeholder}
            data={citizenshipArray}
            {...editPersonalInfoForm.getInputProps("Citizenship.Id")}
            key={editPersonalInfoForm.key("Citizenship.Id")}
          />
        </FormGroup>
        <FormGroup>
          <TextInput
            label={field.placeOfBirth.label}
            placeholder={field.placeOfBirth.placeholder}
            {...editPersonalInfoForm.getInputProps("BirthPlace")}
            key={editPersonalInfoForm.key("BirthPlace")}
          />
          <DatePickerInput
            label="Date of Birth"
            value={editPersonalInfoForm.values.BirthDate}
            setValue={(iso) => editPersonalInfoForm.setFieldValue("BirthDate", iso!)}
            error={editPersonalInfoForm.errors.BirthDate}
          />

          <Select
            label={field.bloodType.label}
            placeholder={field.bloodType.placeholder}
            data={bloodTypeArray}
            {...editPersonalInfoForm.getInputProps("BloodType.Id")}
            key={editPersonalInfoForm.key("BloodType.Id")}
          />
        </FormGroup>
        <FormGroup>
          <Select
            label={field.civilStatus.label}
            placeholder={field.civilStatus.placeholder}
            data={civilStatusArray}
            {...editPersonalInfoForm.getInputProps("CivilStatus.Id")}
            key={editPersonalInfoForm.key("CivilStatus.Id")}
          />
          <Select
            label={field.religion.label}
            placeholder={field.religion.placeholder}
            data={religionArray}
            {...editPersonalInfoForm.getInputProps("Religion.Id")}
            key={editPersonalInfoForm.key("Religion.Id")}
          />
        </FormGroup>
        <FormGroup>
          <NumberField
            label={field.weight.label}
            unit="kg"
            {...editPersonalInfoForm.getInputProps("Weight")}
            key={editPersonalInfoForm.key("Weight")}
          />
          <NumberField
            label={field.height.label}
            unit="cm"
            {...editPersonalInfoForm.getInputProps("Height")}
            key={editPersonalInfoForm.key("Height")}
          />
        </FormGroup>
        <FormGroup>
          <MobileNumberInput
            label={field.mobileNumber.label}
            placeholder={field.mobileNumber.format}
            onCountryChange={setContactCountryCode}
            {...editPersonalInfoForm.getInputProps("ContactNo")}
            key={editPersonalInfoForm.key("ContactNo")}
          />
          <TextInput
            label={field.emailAddress.label}
            placeholder={field.emailAddress.placeholder}
            {...editPersonalInfoForm.getInputProps("Email")}
            key={editPersonalInfoForm.key("Email")}
          />
        </FormGroup>
      </Stack>
    </Modal>
  );
}
