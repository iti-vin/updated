import { DatePickerInput, FormGroup, Modal, TextInput } from "@shared/components";
import { useProfileStore } from "../../../store";
import { useSetTimer } from "@shared/utils/SetTimer";
import ModalFooterButton from "@shared/ui/modals/footer";
import { Stack } from "@mantine/core";
import labelData from "shared/assets/data/placeholder.json";
import ErrorNotification from "@shared/components/error-toast";
import { useEditFamilyForm } from "@shared/hooks/useForm/ProfleFamilyInfo";
import { appendFormData } from "@shared/hooks/useAppendForm";

type FormProps = ReturnType<typeof useEditFamilyForm>;
interface Props {
  editFamilyInfoForm: FormProps;
}

export function EditFamilyInfoModal({ editFamilyInfoForm }: Props) {
  const { ...props } = useProfileStore();

  const formId = "update-family-info";

  const label = labelData.placeholder;

  const handleClose = () => props.setEditFamilyInfo(false);

  const handleSubmit = (values: typeof editFamilyInfoForm.values) => {
    const formData = new FormData();
    props.setRequestedFamilyInfoData({
      ...values,
    });
    appendFormData(formData, {
      ...values,
    });

    props.setFormData(formData);

    props.setUpdateFamilyInfo(true);
    props.setEditFamilyInfo(false);
  };

  useSetTimer(() => props.setError(""), props.isOpenEditFamilyInfo);

  return (
    <Modal
      header="Edit Other Information"
      opened={props.isOpenEditFamilyInfo}
      onClose={handleClose}
      formProps={{
        id: formId,
        onSubmit: editFamilyInfoForm.onSubmit(handleSubmit),
      }}
      footer={<ModalFooterButton formId={formId} handleClose={handleClose} labelSubmit="Update" />}>
      <Stack>
        <ErrorNotification errors={props.error} />
        <FormGroup>
          <TextInput
            label={label.spouseName.label}
            placeholder={label.spouseName.placeholder}
            {...editFamilyInfoForm.getInputProps("Spouse.Name")}
            key={editFamilyInfoForm.key("Spouse.Name")}
          />

          <DatePickerInput
            label={label.spouseBirthdate.label}
            placeholder="Select date"
            defaultValue={null}
            value={editFamilyInfoForm.values.Spouse.BirthDate}
            setValue={(value) => editFamilyInfoForm.setFieldValue("Spouse.BirthDate", value!)}
            {...editFamilyInfoForm.getInputProps("Spouse.BirthDate")}
            key={editFamilyInfoForm.key("Spouse.BirthDate")}
          />
          <TextInput
            label={label.spouseOccupation.label}
            placeholder={label.spouseOccupation.placeholder}
            {...editFamilyInfoForm.getInputProps("Spouse.Occupation")}
            key={editFamilyInfoForm.key("Spouse.Occupation")}
          />
          <TextInput
            label={label.spouseEmployer.label}
            placeholder={label.spouseEmployer.placeholder}
            {...editFamilyInfoForm.getInputProps("Spouse.Employer")}
            key={editFamilyInfoForm.key("Spouse.Employer")}
          />
        </FormGroup>
        <FormGroup>
          <TextInput
            label={label.fatherName.label}
            placeholder={label.fatherName.placeholder}
            {...editFamilyInfoForm.getInputProps("Father.Name")}
            key={editFamilyInfoForm.key("Father.Name")}
          />

          <DatePickerInput
            label={label.fatherBirthdate.label}
            placeholder="Select date"
            defaultValue={null}
            value={editFamilyInfoForm.values.Father.BirthDate}
            setValue={(value) => editFamilyInfoForm.setFieldValue("Father.BirthDate", value!)}
            {...editFamilyInfoForm.getInputProps("Father.BirthDate")}
            key={editFamilyInfoForm.key("Father.BirthDate")}
          />
          <TextInput
            label={label.fatherOccupation.label}
            placeholder={label.fatherOccupation.placeholder}
            {...editFamilyInfoForm.getInputProps("Father.Occupation")}
            key={editFamilyInfoForm.key("Father.Occupation")}
          />
          <TextInput
            label={label.fatherEmployer.label}
            placeholder={label.fatherEmployer.placeholder}
            {...editFamilyInfoForm.getInputProps("Father.Employer")}
            key={editFamilyInfoForm.key("Father.Employer")}
          />
        </FormGroup>
        <FormGroup>
          <TextInput
            label={label.motherName.label}
            placeholder={label.motherName.placeholder}
            {...editFamilyInfoForm.getInputProps("Mother.Name")}
            key={editFamilyInfoForm.key("Mother.Name")}
          />

          <DatePickerInput
            label={label.motherBirthdate.label}
            placeholder="Select date"
            defaultValue={null}
            value={editFamilyInfoForm.values.Mother.BirthDate}
            setValue={(value) => editFamilyInfoForm.setFieldValue("Mother.BirthDate", value!)}
            {...editFamilyInfoForm.getInputProps("Mother.BirthDate")}
            key={editFamilyInfoForm.key("Mother.BirthDate")}
          />
          <TextInput
            label={label.motherOccupation.label}
            placeholder={label.motherOccupation.placeholder}
            {...editFamilyInfoForm.getInputProps("Mother.Occupation")}
            key={editFamilyInfoForm.key("Mother.Occupation")}
          />
          <TextInput
            label={label.motherEmployer.label}
            placeholder={label.motherEmployer.placeholder}
            {...editFamilyInfoForm.getInputProps("Mother.Employer")}
            key={editFamilyInfoForm.key("Mother.Employer")}
          />
        </FormGroup>
      </Stack>
    </Modal>
  );
}
