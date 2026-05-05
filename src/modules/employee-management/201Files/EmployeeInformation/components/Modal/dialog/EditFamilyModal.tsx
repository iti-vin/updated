import { SimpleGrid, Stack, Text } from "@mantine/core";
import { DatePickerInput, FormGroup, Modal, TextInput } from "@shared/components";
import { useEditERFamilyForm } from "@shared/hooks/useForm/ERFamily";
import { ReactNode, useEffect } from "react";
import { useFiles201Store } from "../../../store";
import { ModalName } from "../../../constant";
import { appendFormData } from "@shared/hooks/useAppendForm";
import ModalFooterButton from "@shared/ui/modals/footer";
import ErrorNotification from "@shared/components/error-toast";
import { placeholder } from "shared/assets/data/placeholder.json";
import { useEMProfileByIdQuery } from "../../../queries";
import { formatNonDefaultDate } from "@shared/utils/sharedUtils";
import { DiscardConfirmation } from "../confirmation";

interface SectionProps {
  label: string;
  children: ReactNode;
}
function SectionForm({ ...props }: SectionProps) {
  return (
    <Stack>
      <Text className="text-[var(--dark-gray)] font-semibold text-lg" children={props.label} />
      {props.children}
    </Stack>
  );
}

type FormProps = ReturnType<typeof useEditERFamilyForm>;

interface Props {
  form: FormProps;
}

export function EditFamilyModal({ form }: Props) {
  const store = useFiles201Store();

  const handleOpen = store.openDialog === ModalName.Family;

  const { data: profileItem } = useEMProfileByIdQuery(store.selectedEmployeeId!);

  const handleClose = () => {
    if (form.isDirty()) {
      store.setDiscardConfirmation(ModalName.Family);
      return;
    }
    store.setDialog("");
    store.setViewRecord(true);
    store.setError("");
  };

  const family = profileItem?.personalInformation?.familyInformation;

  useEffect(() => {
    if (!handleOpen || !store.selectedEmployeeId) return;

    if (!family) return;
    if (form.isDirty()) return;

    form.setValues({
      Spouse: {
        Name: family.spouseName,
        BirthDate: formatNonDefaultDate(family.spouseBirthDate),
        Occupation: family.spouseOccupation,
        Employer: family.spouseEmployer,
      },
      Father: {
        Name: family.fatherName,
        BirthDate: formatNonDefaultDate(family.fatherBirthDate),
        Occupation: family.fatherOccupation,
      },
      Mother: {
        Name: family.motherName,
        BirthDate: formatNonDefaultDate(family.motherBirthDate),
        Occupation: family.motherOccupation,
      },
    });
  }, [handleOpen, store.selectedEmployeeId, family]);

  if (!profileItem) return undefined;

  const formId = "update-ep-family";

  const handleSubmit = (values: typeof form.values) => {
    const formData = new FormData();

    appendFormData(formData, { ...values });
    store.setRequestFamilyData({ ...values });
    store.setFormData(formData);
    store.setDialog("");
    store.setConfirmation(ModalName.Family);
  };

  return (
    <Modal
      opened={store.openDialog === ModalName.Family}
      onClose={handleClose}
      header="Edit Family"
      formProps={{
        id: formId,
        onSubmit: form.onSubmit(handleSubmit),
      }}
      footer={<ModalFooterButton formId={formId} handleClose={handleClose} labelSubmit="Update" />}>
      <Stack>
        <ErrorNotification errors={store.error} />
        <SectionForm label="Spouse's Information">
          <FormGroup>
            <TextInput
              label={placeholder.spouseName.label}
              placeholder={placeholder.spouseName.placeholder}
              {...form.getInputProps("Spouse.Name")}
              key={form.key("Spouse.Name")}
            />
            <DatePickerInput
              label={placeholder.spouseBirthdate.label}
              defaultValue={null}
              value={form.values.Spouse.BirthDate}
              setValue={(value) => form.setFieldValue("Spouse.BirthDate", value!)}
              {...form.getInputProps("Spouse.BirthDate")}
              key={form.key("Spouse.BirthDate")}
            />
          </FormGroup>

          <FormGroup>
            <TextInput
              label={placeholder.spouseOccupation.label}
              placeholder={placeholder.spouseOccupation.placeholder}
              {...form.getInputProps("Spouse.Occupation")}
              key={form.key("Spouse.Occupation")}
            />
            <TextInput
              label={placeholder.spouseEmployer.label}
              placeholder={placeholder.spouseEmployer.placeholder}
              {...form.getInputProps("Spouse.Employer")}
              key={form.key("Spouse.Employer")}
            />
          </FormGroup>
        </SectionForm>

        <SectionForm label="Father's Information">
          <FormGroup>
            <TextInput
              label={placeholder.fatherName.label}
              placeholder={placeholder.fatherName.placeholder}
              {...form.getInputProps("Father.Name")}
              key={form.key("Father.Name")}
            />
            <DatePickerInput
              label={placeholder.fatherBirthdate.label}
              defaultValue={null}
              value={form.values.Father.BirthDate}
              setValue={(value) => form.setFieldValue("Father.BirthDate", value!)}
              {...form.getInputProps("Father.BirthDate")}
              key={form.key("Father.BirthDate")}
            />
          </FormGroup>

          <SimpleGrid className="grid-cols-2">
            <TextInput
              label={placeholder.fatherOccupation.label}
              placeholder={placeholder.fatherOccupation.placeholder}
              {...form.getInputProps("Father.Occupation")}
              key={form.key("Father.Occupation")}
            />
          </SimpleGrid>
        </SectionForm>

        <SectionForm label="Mother's Information">
          <FormGroup>
            <TextInput
              label={placeholder.motherName.label}
              placeholder={placeholder.motherName.placeholder}
              {...form.getInputProps("Mother.Name")}
              key={form.key("Mother.Name")}
            />
            <DatePickerInput
              label={placeholder.motherBirthdate.label}
              defaultValue={null}
              value={form.values.Mother.BirthDate}
              setValue={(value) => form.setFieldValue("Mother.BirthDate", value!)}
              {...form.getInputProps("Mother.BirthDate")}
              key={form.key("Mother.BirthDate")}
            />
          </FormGroup>

          <SimpleGrid className="grid-cols-2">
            <TextInput
              label={placeholder.motherOccupation.label}
              placeholder={placeholder.motherOccupation.placeholder}
              {...form.getInputProps("Mother.Occupation")}
              key={form.key("Mother.Occupation")}
            />
          </SimpleGrid>
        </SectionForm>
      </Stack>

      <DiscardConfirmation
        opened={store.isOpenDiscardConfirmation === ModalName.Family}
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
